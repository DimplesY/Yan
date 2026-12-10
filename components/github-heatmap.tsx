'use client'

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { CalendarDays, Flame, Zap } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import type { ContributionCalendar, ContributionDay } from '@/lib/github'

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const
const WEEKDAY_LABELS = ['', 'Mon', '', 'Wed', '', 'Fri', ''] as const
const LEVELS = [0, 1, 2, 3, 4] as const

function formatMonthRange(from: string, to: string): string {
  return `${from.slice(0, 7).replace('-', '.')} — ${to.slice(0, 7).replace('-', '.')}`
}

function formatDayReadout(day: ContributionDay): string {
  const formattedDate = day.date.replaceAll('-', '.')
  return day.heat > 0 ? `${formattedDate} · ${day.heat} 度` : `${formattedDate} · 0 度（静默）`
}

export function GitHubHeatmap({ calendar }: { calendar: ContributionCalendar }) {
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    if (el.scrollWidth > el.clientWidth) {
      el.scrollLeft = el.scrollWidth
    }
  }, [calendar.weeks.length])

  const monthLabels = useMemo(() => {
    const labels: Array<string | null> = []
    let prevMonth = ''
    let lastLabelCol = -10

    for (let col = 0; col < calendar.weeks.length; col++) {
      const firstDay = calendar.weeks[col].find((d): d is ContributionDay => d !== null)
      if (!firstDay) {
        labels.push(null)
        continue
      }
      const monthKey = firstDay.date.slice(0, 7)
      const monthIdx = Number.parseInt(firstDay.date.slice(5, 7), 10) - 1
      if (monthKey !== prevMonth) {
        prevMonth = monthKey
        if (col - lastLabelCol >= 3 && col <= calendar.weeks.length - 3 && monthIdx >= 0 && monthIdx < 12) {
          labels.push(MONTH_NAMES[monthIdx])
          lastLabelCol = col
        } else {
          labels.push(null)
        }
      } else {
        labels.push(null)
      }
    }

    return labels
  }, [calendar.weeks])

  const graphStyle = {
    '--heatmap-weeks': String(calendar.weeks.length),
  } as CSSProperties

  return (
    <div className="heatmap-plate">
      <div className="heatmap-metrics" aria-label="年度创作热度概览">
        <div className="heatmap-metric-cell">
          <span className="heatmap-metric-label">
            <Flame aria-hidden="true" strokeWidth={1.6} className="heatmap-metric-icon heatmap-metric-icon-accent" />
            <span>ANNUAL HEAT · 年度热度</span>
          </span>
          <div className="heatmap-metric-value-row">
            <strong className="heatmap-metric-primary">{calendar.annualHeat.toFixed(1)}°</strong>
            <span className="heatmap-range">{formatMonthRange(calendar.from, calendar.to)}</span>
          </div>
        </div>

        <div className="heatmap-metric-cell">
          <span className="heatmap-metric-label">
            <CalendarDays aria-hidden="true" strokeWidth={1.5} className="heatmap-metric-icon" />
            <span>ACTIVE DAYS · 活跃天数</span>
          </span>
          <strong className="heatmap-metric-value">{calendar.activeDays} 天</strong>
        </div>

        <div className="heatmap-metric-cell">
          <span className="heatmap-metric-label">
            <Zap aria-hidden="true" strokeWidth={1.5} className="heatmap-metric-icon" />
            <span>LONGEST STREAK · 最长连续</span>
          </span>
          <div className="heatmap-metric-value-row">
            <strong className="heatmap-metric-value">{calendar.longestStreak} 天</strong>
            <a
              href={`https://github.com/${encodeURIComponent(calendar.username)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="heatmap-profile-link text-link">
              <SiGithub aria-hidden="true" size={13} className="link-icon" />
              <span>@{calendar.username} ↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="heatmap-canvas-band">
        <div
          ref={scrollRef}
          className="heatmap-scroll"
          tabIndex={0}
          role="region"
          aria-label="GitHub 创作热度热力图">
          <div className="heatmap-graph" style={graphStyle}>
            <div className="heatmap-months" aria-hidden="true">
              <span className="heatmap-corner-spacer" />
              {monthLabels.map((label, idx) => (
                <span key={idx} className="heatmap-month-cell">
                  {label ?? ''}
                </span>
              ))}
            </div>

            <div className="heatmap-body">
              <div className="heatmap-weekdays" aria-hidden="true">
                {WEEKDAY_LABELS.map((label, idx) => (
                  <span key={idx} className="heatmap-weekday-label">
                    {label}
                  </span>
                ))}
              </div>

              {calendar.weeks.map((week, weekIdx) => (
                <div className="heatmap-week" key={weekIdx}>
                  {week.map((day, dayIdx) =>
                    day ? (
                      <button
                        key={day.date}
                        type="button"
                        className="heatmap-cell"
                        data-level={day.level}
                        data-selected={selectedDay?.date === day.date ? 'true' : undefined}
                        aria-label={`${day.date}：${day.heat} 度`}
                        onMouseEnter={() => setSelectedDay(day)}
                        onFocus={() => setSelectedDay(day)}
                        onClick={() => setSelectedDay(day)}
                      />
                    ) : (
                      <span key={`empty-${weekIdx}-${dayIdx}`} className="heatmap-cell-empty" aria-hidden="true" />
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="heatmap-footer">
          <p className="heatmap-readout" aria-live="polite">
            {selectedDay ? formatDayReadout(selectedDay) : '悬停或聚焦方格查看当日热度'}
          </p>

          <div className="heatmap-legend" aria-hidden="true">
            <span>0°</span>
            <div className="heatmap-legend-cells">
              {LEVELS.map((level) => (
                <span key={level} className="heatmap-legend-cell" data-level={level} />
              ))}
            </div>
            <span>100°</span>
          </div>
        </div>
      </div>
    </div>
  )
}
