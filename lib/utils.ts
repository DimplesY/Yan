import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * 估算文章阅读时长（分钟）：
 * 中文字符按 ~320 字/分钟、英文词按 ~200 词/分钟估算，代码围栏按低密度折算，最少 1 分钟。
 */
export function estimateReadingMinutes(markdown: string): number {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, (block) => {
    const lineCount = block.split('\n').length
    return ' code '.repeat(Math.min(lineCount, 40))
  })
  const plain = withoutCode
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')

  const cjkChars = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) ?? []).length
  const latinWords = (plain.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[A-Za-z0-9_'-]+/g) ?? []).length
  const minutes = cjkChars / 320 + latinWords / 200
  return Math.max(1, Math.round(minutes))
}
