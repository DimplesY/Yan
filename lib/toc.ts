import { isValidElement, type ReactNode } from 'react'

export type Heading = {
  depth: 2 | 3
  text: string
  id: string
}

const FENCE = /^\s{0,3}(`{3,}|~{3,})/

// 去掉标题里的行内 Markdown，得到与页面显示一致的纯文本。
function inlineText(raw: string) {
  return raw
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(.*?)\1/g, '$2')
    .trim()
}

export function slugifyHeading(text: string) {
  const slug = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return slug || 'section'
}

// 只取正文里真实存在的二级与三级标题；代码围栏内的井号不算标题。
export function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = []
  const seen = new Map<string, number>()
  let fence: { char: string; length: number } | null = null

  for (const line of markdown.split('\n')) {
    const fenceMatch = FENCE.exec(line)
    if (fenceMatch) {
      const marker = fenceMatch[1]
      if (!fence) fence = { char: marker[0], length: marker.length }
      else if (marker[0] === fence.char && marker.length >= fence.length) fence = null
      continue
    }
    if (fence) continue

    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line)
    if (!match) continue

    const text = inlineText(match[2])
    if (!text) continue

    const base = slugifyHeading(text)
    const count = seen.get(base) ?? 0
    seen.set(base, count + 1)

    headings.push({ depth: match[1].length as 2 | 3, text, id: count ? `${base}-${count}` : base })
  }

  return headings
}

export function headingText(children: ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children)
  if (Array.isArray(children)) return children.map(headingText).join('')
  if (isValidElement<{ children?: ReactNode }>(children)) return headingText(children.props.children)
  return ''
}
