import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  buildContributionCalendar,
  calculateAnnualHeat,
  calculateDailyHeat,
  parseContributionsApiJson,
  parseGitHubContributionsHtml,
} from '../lib/github'

test('calculates daily heat degrees along a 0-100 logarithmic scale', () => {
  assert.equal(calculateDailyHeat(0), 0)
  assert.equal(calculateDailyHeat(-3), 0)
  assert.equal(calculateDailyHeat(1), 18)
  assert.equal(calculateDailyHeat(3), 36)
  assert.equal(calculateDailyHeat(15), 72)
  assert.equal(calculateDailyHeat(50), 100)
})

test('calculates annual heat degrees from volume, active cadence, and streak', () => {
  assert.equal(calculateAnnualHeat({ total: 0, activeDays: 0, totalDays: 365, longestStreak: 0 }), 0)
  const sample = calculateAnnualHeat({ total: 1456, activeDays: 197, totalDays: 366, longestStreak: 41 })
  assert.ok(sample > 85 && sample <= 100)
  assert.equal(calculateAnnualHeat({ total: 5000, activeDays: 365, totalDays: 365, longestStreak: 100 }), 100)
})

test('parses GitHub contributions HTML across arbitrary attribute order and tooltips', () => {
  const sampleHtml = `
    <div class="js-yearly-contributions">
      <h2 id="js-contribution-activity-description" class="f4">
        1,240
        contributions
        in the last year
      </h2>
      <table>
        <tbody>
          <tr>
            <td id="day-2" data-date="2026-01-06" data-level="3" class="ContributionCalendar-day"></td>
            <tool-tip for="day-2">12 contributions on January 6th.</tool-tip>
            <td class="ContributionCalendar-day" data-level="0" data-date="2026-01-04" id="day-0"></td>
            <tool-tip for="day-0">No contributions on January 4th.</tool-tip>
            <td data-date="2026-01-05" id="day-1" class="ContributionCalendar-day" data-level="1"></td>
            <tool-tip for="day-1">1 contribution on January 5th.</tool-tip>
          </tr>
        </tbody>
      </table>
    </div>
  `

  const calendar = parseGitHubContributionsHtml(sampleHtml, 'DimplesY')
  assert.ok(calendar)
  assert.equal(calendar.username, 'DimplesY')
  assert.equal(calendar.total, 1240)
  assert.ok(calendar.annualHeat > 0 && calendar.annualHeat <= 100)
  assert.equal(calendar.from, '2026-01-04')
  assert.equal(calendar.to, '2026-01-06')
  assert.deepEqual(calendar.days, [
    { date: '2026-01-04', count: 0, heat: 0, level: 0 },
    { date: '2026-01-05', count: 1, heat: 18, level: 1 },
    { date: '2026-01-06', count: 12, heat: calculateDailyHeat(12), level: 3 },
  ])
  assert.equal(calendar.activeDays, 2)
  assert.equal(calendar.longestStreak, 2)
  assert.equal(calendar.currentStreak, 2)
})

test('aligns weeks Sunday-to-Saturday and computes streaks when today is zero', () => {
  // 2026-01-07 is Wednesday (weekday 3), 2026-01-10 is Saturday (weekday 6)
  const calendar = buildContributionCalendar('DimplesY', [
    { date: '2026-01-07', count: 2, level: 1 },
    { date: '2026-01-08', count: 5, level: 2 },
    { date: '2026-01-09', count: 4, level: 2 },
    { date: '2026-01-10', count: 0, level: 0 },
  ])

  assert.ok(calendar)
  assert.equal(calendar.weeks.length, 1)
  assert.equal(calendar.weeks[0][0], null)
  assert.equal(calendar.weeks[0][1], null)
  assert.equal(calendar.weeks[0][2], null)
  assert.equal(calendar.weeks[0][3]?.date, '2026-01-07')
  assert.equal(calendar.weeks[0][6]?.date, '2026-01-10')
  assert.equal(calendar.total, 11)
  assert.equal(calendar.activeDays, 3)
  assert.equal(calendar.longestStreak, 3)
  assert.equal(calendar.currentStreak, 3)
})

test('parses fallback JSON payload and returns null on empty or malformed input', () => {
  const parsed = parseContributionsApiJson(
    {
      total: { lastYear: 42 },
      contributions: [
        { date: '2026-05-01', count: 3, level: 2 },
        { date: '2026-05-02', count: 0, level: 0 },
        { date: 'invalid-date', count: 9, level: 4 },
      ],
    },
    'DimplesY',
  )

  assert.ok(parsed)
  assert.equal(parsed.total, 42)
  assert.equal(parsed.days.length, 2)
  assert.equal(parsed.days[0].heat, 36)
  assert.equal(parsed.activeDays, 1)
  assert.equal(parseGitHubContributionsHtml('<div>empty</div>', 'DimplesY'), null)
  assert.equal(parseContributionsApiJson(null, 'DimplesY'), null)
})
