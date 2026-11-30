import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page page-enter">
      <p className="empty-eyebrow">ERROR 404 · 空白页</p>
      <h1>
        这一页，还没有写下<span>.</span>
      </h1>
      <p className="not-found-copy">页面可能已移动，或这个地址有一点偏差。</p>
      <div className="hero-actions">
        <Link href="/" className="editorial-cta">
          回到主页 →
        </Link>
        <Link href="/writing" className="outline-link">
          浏览文章
        </Link>
      </div>
    </main>
  )
}
