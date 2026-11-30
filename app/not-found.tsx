import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page page-enter">
      <p className="empty-eyebrow">ERROR 404 · 空白页</p>
      <h1>
        这一页，还没有写下<span>.</span>
      </h1>
      <p className="not-found-copy">文章可能已移动，或这个地址有一点偏差。</p>
      <Link href="/" className="editorial-cta">
        回到文章索引 →
      </Link>
    </main>
  )
}
