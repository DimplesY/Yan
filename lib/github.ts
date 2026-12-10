export type ContributionLevel = 0 | 1 | 2 | 3 | 4

export interface ContributionDay {
  date: string
  count: number
  heat: number
  level: ContributionLevel
}

export interface ContributionCalendar {
  username: string
  total: number
  annualHeat: number
  days: ContributionDay[]
  weeks: (ContributionDay | null)[][]
  activeDays: number
  longestStreak: number
  currentStreak: number
  from: string
  to: string
}

const DAY_MS = 86_400_000
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

/**
 * 单日热度计算规则（0°–100°）：
 * - 0 次提交记为 0°（静默冰点）
 * - 有提交时按对数升温曲线映射到 18°–100°：min(100, round(18 × log₂(count + 1)))
 *   参考刻度：1 次 ≈ 18°、3 次 ≈ 36°、10 次 ≈ 62°、19 次 ≈ 78°、46+ 次 = 100°（沸点）
 */
export function calculateDailyHeat(count: number): number {
  if (!Number.isFinite(count) || count <= 0) return 0
  return Math.min(100, Math.round(18 * Math.log2(count + 1)))
}

/**
 * 年度综合热度计算规则（0.0°–100.0°）：
 * 由三项维度加权构成（保留 1 位小数）：
 * 1. 产出强度（最高 50°）：50 × min(1, log10(total + 1) / log10(2000))
 * 2. 活跃频率（最高 30°）：30 × min(1, (activeDays / totalDays) / 0.65)
 * 3. 专注连击（最高 20°）：20 × min(1, longestStreak / 45)
 */
export function calculateAnnualHeat({
  total,
  activeDays,
  totalDays,
  longestStreak,
}: {
  total: number
  activeDays: number
  totalDays: number
  longestStreak: number
}): number {
  if (total <= 0 || totalDays <= 0) return 0
  const volumeScore = 50 * Math.min(1, Math.log10(total + 1) / Math.log10(2000))
  const cadenceScore = 30 * Math.min(1, activeDays / totalDays / 0.65)
  const streakScore = 20 * Math.min(1, longestStreak / 45)
  return Math.min(100, Math.round((volumeScore + cadenceScore + streakScore) * 10) / 10)
}

function toUtcMs(date: string): number {
  return new Date(`${date}T00:00:00Z`).getTime()
}

function clampLevel(value: number): ContributionLevel {
  if (value <= 0) return 0
  if (value === 1) return 1
  if (value === 2) return 2
  if (value === 3) return 3
  return 4
}

export function buildContributionCalendar(
  username: string,
  rawDays: Array<{ date: string; count: number; level: ContributionLevel }>,
  declaredTotal?: number,
): ContributionCalendar | null {
  const byDate = new Map<string, ContributionDay>()
  for (const item of rawDays) {
    if (!DATE_RE.test(item.date)) continue
    const count = Number.isFinite(item.count) && item.count > 0 ? Math.floor(item.count) : 0
    const level = clampLevel(item.level)
    byDate.set(item.date, {
      date: item.date,
      count,
      heat: calculateDailyHeat(count),
      level,
    })
  }

  if (byDate.size === 0) return null

  const days = Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date))

  const weeks: (ContributionDay | null)[][] = []
  let currentWeek: (ContributionDay | null)[] = []

  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  for (let i = 0; i < firstWeekday; i++) {
    currentWeek.push(null)
  }

  for (const day of days) {
    currentWeek.push(day)
    if (currentWeek.length === 7) {
      weeks.push(currentWeek)
      currentWeek = []
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null)
    }
    weeks.push(currentWeek)
  }

  let activeDays = 0
  let longestStreak = 0
  let runningStreak = 0
  let prevMs: number | null = null
  let sumCount = 0

  for (const day of days) {
    const ms = toUtcMs(day.date)
    sumCount += day.count
    if (day.count > 0) {
      activeDays += 1
      if (prevMs !== null && ms - prevMs === DAY_MS) {
        runningStreak += 1
      } else {
        runningStreak = 1
      }
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak
      }
    } else {
      runningStreak = 0
    }
    prevMs = ms
  }

  // 计算当前连续天数：若最后一天为 0，允许以倒数第二天（昨天）作为未中断起点
  let currentStreak = 0
  let endIndex = days.length - 1
  if (days[endIndex].count === 0 && days.length > 1 && days[endIndex - 1].count > 0) {
    endIndex -= 1
  }
  if (days[endIndex].count > 0) {
    currentStreak = 1
    let cursorMs = toUtcMs(days[endIndex].date)
    for (let i = endIndex - 1; i >= 0; i--) {
      const day = days[i]
      const ms = toUtcMs(day.date)
      if (day.count > 0 && cursorMs - ms === DAY_MS) {
        currentStreak += 1
        cursorMs = ms
      } else {
        break
      }
    }
  }

  const total =
    typeof declaredTotal === 'number' && Number.isFinite(declaredTotal) && declaredTotal >= 0
      ? Math.floor(declaredTotal)
      : sumCount

  const annualHeat = calculateAnnualHeat({
    total,
    activeDays,
    totalDays: days.length,
    longestStreak,
  })

  return {
    username,
    total,
    annualHeat,
    days,
    weeks,
    activeDays,
    longestStreak,
    currentStreak,
    from: days[0].date,
    to: days[days.length - 1].date,
  }
}

function readAttr(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`\\b${name}=["']([^"']+)["']`, 'i'))
  return match ? match[1] : null
}

function parseTooltipCount(text: string): number {
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (/^no\s+contributions?/i.test(normalized)) return 0
  const match = normalized.match(/([\d,]+)\s+contributions?\b/i)
  if (!match) return 0
  const parsed = Number.parseInt(match[1].replaceAll(',', ''), 10)
  return Number.isFinite(parsed) ? parsed : 0
}

export function parseGitHubContributionsHtml(html: string, username: string): ContributionCalendar | null {
  if (!html) return null

  let declaredTotal: number | undefined
  const totalMatch = html.match(/id=["']js-contribution-activity-description["'][^>]*>([\s\S]*?)<\/h2>/i)
  if (totalMatch) {
    const countMatch = totalMatch[1].match(/([\d,]+)\s+contributions?\b/i)
    if (countMatch) {
      const parsed = Number.parseInt(countMatch[1].replaceAll(',', ''), 10)
      if (Number.isFinite(parsed)) declaredTotal = parsed
    }
  }

  const tooltipCounts = new Map<string, number>()
  const tooltipRe = /<tool-tip\b[^>]*\bfor=["']([^"']+)["'][^>]*>([\s\S]*?)<\/tool-tip>/gi
  for (const match of html.matchAll(tooltipRe)) {
    tooltipCounts.set(match[1], parseTooltipCount(match[2]))
  }

  const days: Array<{ date: string; count: number; level: ContributionLevel }> = []
  const cellRe = /<td\b[^>]*\bclass=["'][^"']*ContributionCalendar-day[^"']*["'][^>]*>/gi
  for (const match of html.matchAll(cellRe)) {
    const tag = match[0]
    const date = readAttr(tag, 'data-date')
    const levelRaw = readAttr(tag, 'data-level')
    const id = readAttr(tag, 'id')
    if (!date || !DATE_RE.test(date) || !levelRaw) continue

    const parsedLevel = Number.parseInt(levelRaw, 10)
    if (!Number.isFinite(parsedLevel)) continue
    const level = clampLevel(parsedLevel)

    let count = id ? tooltipCounts.get(id) : undefined
    if (count === undefined) {
      count = level > 0 ? level : 0
    }

    days.push({ date, count, level })
  }

  return buildContributionCalendar(username, days, declaredTotal)
}

export function parseContributionsApiJson(json: unknown, username: string): ContributionCalendar | null {
  if (!json || typeof json !== 'object') return null
  const record = json as {
    total?: Record<string, unknown>
    contributions?: unknown
  }

  if (!Array.isArray(record.contributions)) return null

  const days: Array<{ date: string; count: number; level: ContributionLevel }> = []
  for (const entry of record.contributions) {
    if (!entry || typeof entry !== 'object') continue
    const item = entry as { date?: unknown; count?: unknown; level?: unknown }
    if (typeof item.date !== 'string' || !DATE_RE.test(item.date)) continue
    const count =
      typeof item.count === 'number' && Number.isFinite(item.count) ? Math.max(0, Math.floor(item.count)) : 0
    const levelNum = typeof item.level === 'number' && Number.isFinite(item.level) ? item.level : 0
    days.push({
      date: item.date,
      count,
      level: clampLevel(levelNum),
    })
  }

  const lastYear = record.total?.lastYear
  const declaredTotal = typeof lastYear === 'number' && Number.isFinite(lastYear) ? lastYear : undefined

  return buildContributionCalendar(username, days, declaredTotal)
}

export async function getGitHubContributions(username = 'DimplesY'): Promise<ContributionCalendar | null> {
  const encoded = encodeURIComponent(username)

  try {
    const response = await fetch(`https://github.com/users/${encoded}/contributions`, {
      headers: { 'User-Agent': 'yan-site' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    })
    if (response.ok) {
      const html = await response.text()
      const parsed = parseGitHubContributionsHtml(html, username)
      if (parsed) return parsed
    }
  } catch {
    // 主源不可达时静默回退到公开 JSON API
  }

  try {
    const fallback = await fetch(`https://github-contributions-api.jogruber.de/v4/${encoded}?y=last`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    })
    if (fallback.ok) {
      const data: unknown = await fallback.json()
      const parsed = parseContributionsApiJson(data, username)
      if (parsed) return parsed
    }
  } catch {
    // 离线或超时时由组件层降级展示静态提示
  }

  return null
}
