'use client'

import { useEffect, useRef, useState } from 'react'
import type { Heading } from '@/lib/toc'

const ACTIVE_OFFSET = 160

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const visible = headings.length >= 3
  const [wide, setWide] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const [marker, setMarker] = useState<{ y: number; height: number } | null>(null)
  const railRef = useRef<HTMLElement>(null)
  const listRef = useRef<HTMLOListElement>(null)
  const key = headings.map((heading) => heading.id).join('|')

  // 窄屏不渲染目录，也就不必挂滚动监听
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1180px)')
    const update = () => setWide(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // 高亮当前章节：取最后一个已经滚过阈值线的标题
  useEffect(() => {
    const ids = key && visible && wide ? key.split('|') : []
    if (!ids.length) return

    let frame = 0
    const measure = () => {
      frame = 0
      let current = ids[0]
      for (const id of ids) {
        const element = document.getElementById(id)
        if (!element) continue
        if (element.getBoundingClientRect().top - ACTIVE_OFFSET > 0) break
        current = id
      }
      setActive(current)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [key, visible, wide])

  // 让强调条滑到当前条目上
  useEffect(() => {
    const list = listRef.current
    if (!list || !active) {
      setMarker(null)
      return
    }
    const item = list.querySelector<HTMLElement>(`li[data-id="${CSS.escape(active)}"]`)
    if (!item) return

    setMarker({ y: item.offsetTop, height: item.offsetHeight })

    // 当前条目移出目录可视区时把目录跟上，避免高亮停在看不见的地方
    const rail = railRef.current
    if (!rail || rail.scrollHeight <= rail.clientHeight + 2) return
    const padding = 12
    const top = item.offsetTop
    const bottom = top + item.offsetHeight
    if (top < rail.scrollTop + padding) rail.scrollTo({ top: Math.max(0, top - padding) })
    else if (bottom > rail.scrollTop + rail.clientHeight - padding)
      rail.scrollTo({ top: bottom - rail.clientHeight + padding })
  }, [active, key])

  // 两端渐隐：列表超出可视高度时，按滚动位置决定哪一端淡出
  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const update = () => {
      const scrollable = rail.scrollHeight > rail.clientHeight + 2
      const atTop = rail.scrollTop <= 2
      const atBottom = rail.scrollTop + rail.clientHeight >= rail.scrollHeight - 2
      rail.dataset.fade = !scrollable ? 'none' : atTop ? 'bottom' : atBottom ? 'top' : 'both'
    }

    update()
    rail.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(rail)
    return () => {
      rail.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [key])

  if (!visible) return null

  return (
    <div className="reading-toc-slot">
      <nav className="reading-toc" aria-labelledby="reading-toc-title" ref={railRef} data-fade="none">
        <p className="reading-toc-title" id="reading-toc-title">
          目录
        </p>
        <ol ref={listRef}>
          {headings.map((heading) => (
            <li
              key={heading.id}
              data-id={heading.id}
              data-depth={heading.depth}
              data-active={heading.id === active || undefined}>
              <a href={`#${heading.id}`} aria-current={heading.id === active ? 'location' : undefined}>
                {heading.text}
              </a>
            </li>
          ))}
        </ol>
        <span
          className="reading-toc-marker"
          aria-hidden="true"
          data-visible={marker ? 'true' : undefined}
          style={marker ? { transform: `translateY(${marker.y}px)`, height: marker.height } : undefined}
        />
      </nav>
    </div>
  )
}
