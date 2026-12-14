'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Terminal } from 'lucide-react'

type CopyState = 'idle' | 'copied' | 'failed'

const RESET_DELAY = 1600

export function CopyCommandButton({ command, label = '复制启动命令' }: { command: string; label?: string }) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command)
      setState('copied')
    } catch {
      setState('failed')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), RESET_DELAY)
  }

  return (
    <>
      <button
        type="button"
        className="text-link project-cmd-link"
        data-copied={state === 'copied' ? 'true' : undefined}
        onClick={handleCopy}
        title={`点击复制：${command}`}
        aria-label={`复制快速启动命令：${command}`}>
        {state === 'copied' ? (
          <Check aria-hidden="true" strokeWidth={1.7} className="link-icon" />
        ) : (
          <Terminal aria-hidden="true" strokeWidth={1.5} className="link-icon" />
        )}
        <span>{state === 'copied' ? '已复制命令' : state === 'failed' ? '复制失败' : label}</span>
      </button>
      <span role="status" className="sr-only">
        {state === 'copied' ? `已复制命令 ${command}` : state === 'failed' ? '复制失败，请手动复制命令' : ''}
      </span>
    </>
  )
}
