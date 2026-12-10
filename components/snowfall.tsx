'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'

interface Flake {
  x: number
  y: number
  radius: number
  speedY: number
  driftAmp: number
  driftSpeed: number
  phase: number
  alpha: number
  warmTint: boolean
}

const MAX_DPR = 2

function createFlake(width: number, height: number, randomY: boolean): Flake {
  // 三层景深分布：远景微尘、中景柔雪、近景偶发轻羽
  const depth = Math.random()
  const radius = depth < 0.55 ? 0.9 + Math.random() * 0.8 : depth < 0.88 ? 1.6 + Math.random() * 1.0 : 2.5 + Math.random() * 1.1
  const speedY = (0.28 + depth * 0.62) * (0.85 + Math.random() * 0.35)
  const driftAmp = 0.22 + depth * 0.48
  const driftSpeed = 0.0005 + Math.random() * 0.0007
  const alpha = depth < 0.55 ? 0.16 + Math.random() * 0.16 : depth < 0.88 ? 0.26 + Math.random() * 0.22 : 0.34 + Math.random() * 0.2

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -radius * 4 - Math.random() * 32,
    radius,
    speedY,
    driftAmp,
    driftSpeed,
    phase: Math.random() * Math.PI * 2,
    alpha,
    warmTint: Math.random() < 0.18,
  }
}

function targetFlakeCount(width: number, height: number): number {
  const area = width * height
  const count = Math.round(area / 23000)
  return Math.max(24, Math.min(64, count))
}

export function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()
  const themeRef = useRef<string | undefined>(resolvedTheme)

  useEffect(() => {
    themeRef.current = resolvedTheme
  }, [resolvedTheme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let frameId = 0
    let lastTime = 0
    let running = false

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const desired = targetFlakeCount(width, height)
      if (flakes.length === 0) {
        flakes = Array.from({ length: desired }, () => createFlake(width, height, true))
      } else if (flakes.length < desired) {
        for (let i = flakes.length; i < desired; i++) {
          flakes.push(createFlake(width, height, true))
        }
      } else if (flakes.length > desired) {
        flakes.length = desired
      }
    }

    const draw = (now: number) => {
      if (!running) return

      const dt = lastTime ? Math.min((now - lastTime) / 16.6667, 2.5) : 1
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      const isLight = themeRef.current === 'light'

      for (const flake of flakes) {
        flake.y += flake.speedY * dt
        flake.x += Math.sin(now * flake.driftSpeed + flake.phase) * flake.driftAmp * dt + 0.08 * dt

        if (flake.y > height + flake.radius * 4) {
          const next = createFlake(width, height, false)
          flake.x = next.x
          flake.y = next.y
          flake.radius = next.radius
          flake.speedY = next.speedY
          flake.driftAmp = next.driftAmp
          flake.driftSpeed = next.driftSpeed
          flake.phase = next.phase
          flake.alpha = next.alpha
          flake.warmTint = next.warmTint
        } else if (flake.x > width + flake.radius * 4) {
          flake.x = -flake.radius * 3
        } else if (flake.x < -flake.radius * 4) {
          flake.x = width + flake.radius * 3
        }

        // 暗色主题：素净骨白雪粒；亮色宣纸：柔和暖灰雪粒（纯色实心圆点，不加发光渐变）
        const color = isLight
          ? flake.warmTint
            ? `rgba(158, 83, 43, ${(flake.alpha * 0.34).toFixed(3)})`
            : `rgba(138, 126, 112, ${(flake.alpha * 0.52).toFixed(3)})`
          : flake.warmTint
            ? `rgba(212, 163, 89, ${(flake.alpha * 0.55).toFixed(3)})`
            : `rgba(242, 237, 228, ${flake.alpha.toFixed(3)})`

        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
        ctx.fill()
      }

      frameId = window.requestAnimationFrame(draw)
    }

    const stop = () => {
      running = false
      if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
      ctx.clearRect(0, 0, width, height)
    }

    const start = () => {
      if (motionQuery.matches || document.hidden || running) return
      running = true
      lastTime = 0
      resize()
      frameId = window.requestAnimationFrame(draw)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        running = false
        if (frameId) {
          window.cancelAnimationFrame(frameId)
          frameId = 0
        }
      } else {
        start()
      }
    }

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stop()
      } else {
        start()
      }
    }

    resize()
    start()

    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />
}
