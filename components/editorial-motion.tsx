'use client'

import { useRef, type MouseEvent, type ReactNode } from 'react'
import { MotionConfig, motion } from 'motion/react'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 18,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}>
      {children}
    </motion.div>
  )
}

/**
 * 杂志扉页档案板（Folio Plate）：鼠标悬停时产生柔和的纸面聚光微晕，
 * 不使用浮夸阴影或 3D 翻转，在 prefers-reduced-motion 下自动收敛为静态表面。
 */
export function FolioPlate({ children, className }: { children: ReactNode; className?: string }) {
  const plateRef = useRef<HTMLDivElement>(null)

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = plateRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return (
    <motion.div
      ref={plateRef}
      onMouseMove={handleMove}
      className={className}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.16, ease: EDITORIAL_EASE }}>
      {children}
    </motion.div>
  )
}
