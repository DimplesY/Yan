'use client'

import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { SiWechat } from '@icons-pack/react-simple-icons'
import { cn } from '@/lib/utils'

export const WECHAT_ACCOUNT_NAME = '编程进阶录'

type CopyState = 'idle' | 'copied' | 'failed'

const RESET_DELAY = 1600

export function WeChatCopyButton({
  label = `公众号：${WECHAT_ACCOUNT_NAME}`,
  showIcon = true,
  className,
}: {
  label?: string
  showIcon?: boolean
  className?: string
}) {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WECHAT_ACCOUNT_NAME)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }

    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopyState('idle'), RESET_DELAY)
  }

  const displayText =
    copyState === 'copied'
      ? `已复制「${WECHAT_ACCOUNT_NAME}」`
      : copyState === 'failed'
        ? `请搜索「${WECHAT_ACCOUNT_NAME}」`
        : label

  return (
    <>
      <button
        type="button"
        className={cn('text-link wechat-copy-btn', className)}
        data-copied={copyState === 'copied' ? 'true' : undefined}
        title={`点击复制微信公众号「${WECHAT_ACCOUNT_NAME}」`}
        aria-label={`复制微信公众号「${WECHAT_ACCOUNT_NAME}」`}
        onClick={handleCopy}>
        {copyState === 'copied' ? (
          <Check aria-hidden="true" strokeWidth={1.6} className="link-icon" />
        ) : showIcon ? (
          <SiWechat aria-hidden="true" size={14} className="link-icon" />
        ) : null}
        <span>{displayText}</span>
      </button>
      <span role="status" className="sr-only">
        {copyState === 'copied'
          ? `已复制微信公众号 ${WECHAT_ACCOUNT_NAME}`
          : copyState === 'failed'
            ? `复制失败，请在微信搜索公众号 ${WECHAT_ACCOUNT_NAME}`
            : ''}
      </span>
    </>
  )
}
