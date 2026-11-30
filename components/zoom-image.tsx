'use client'

import type { ImgHTMLAttributes } from 'react'
import { X } from 'lucide-react'
import Zoom from 'react-medium-image-zoom'

export function ZoomImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <Zoom
      wrapElement="span"
      classDialog="article-zoom"
      zoomMargin={24}
      a11yNameButtonZoom="放大图片"
      a11yNameButtonUnzoom="关闭放大图片"
      IconUnzoom={X}>
      {/* 文章图片来自 Markdown，尺寸与 alt 原样透传；放大依赖真实的 img 元素 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img {...props} alt={props.alt ?? ''} />
    </Zoom>
  )
}
