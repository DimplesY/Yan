import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react'
import { EditorialReveal } from '@/components/editorial-motion'
import { getAllTags, getArticlesByTag, getListedArticles } from '@/lib/articles'
import { estimateReadingMinutes } from '@/lib/utils'

export const metadata: Metadata = {
  title: '文章',
  description: 'DimplesY 的写作归档：记录 AI 应用开发、独立产品构建与商业探索。',
}

type Props = { searchParams: Promise<{ tag?: string | string[] }> }

export default async function WritingPage({ searchParams }: Props) {
  const { tag } = await searchParams
  const activeTag = typeof tag === 'string' ? tag : ''
  const allListed = getListedArticles()
  const articles = activeTag ? getArticlesByTag(activeTag) : allListed
  const tags = getAllTags()
  const showFeatured = !activeTag && articles.length > 0
  const featuredArticle = showFeatured ? articles[0] : null
  const remainingArticles = showFeatured ? articles.slice(1) : articles

  return (
    <main id="main-content" className="writing-page">
      <section className="writing-hero" aria-label="文章归档页头">
        <EditorialReveal delay={0} y={10} className="hero-dateline">
          <span className="dateline-issue">WRITING ARCHIVE · 写作空间</span>
          <span className="dateline-status">
            {allListed.length} 篇收录 · 持续更新
          </span>
        </EditorialReveal>

        <div className="writing-hero-head">
          <EditorialReveal delay={0.06} y={16}>
            <p className="hero-kicker">Notes &amp; Essays</p>
            <h1>
              {activeTag ? (
                <>
                  主题：{activeTag}
                  <span>.</span>
                </>
              ) : (
                <>
                  文章索引<span>.</span>
                </>
              )}
            </h1>
            <p className="writing-hero-lead">
              记录持续学习、AI 应用实践、独立产品构建与商业思考。
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.12} y={12} className="writing-hero-actions">
            <a href="/rss.xml" className="outline-link">
              <Rss aria-hidden="true" strokeWidth={1.5} className="size-[14px]" />
              <span>订阅 RSS</span>
              <span aria-hidden="true">↗</span>
            </a>
          </EditorialReveal>
        </div>
      </section>

      <section className="writing-section" aria-label="文章列表">
        <div className="writing-masthead">
          <nav className="topic-tabs" aria-label="按主题浏览">
            <Link
              href="/writing"
              className={!activeTag ? 'current' : undefined}
              aria-current={!activeTag ? 'page' : undefined}>
              全部文章
            </Link>
            {tags.map((item) => (
              <Link
                key={item}
                href={`/writing?tag=${encodeURIComponent(item)}`}
                className={item === activeTag ? 'current' : undefined}
                aria-current={item === activeTag ? 'page' : undefined}>
                {item}
              </Link>
            ))}
          </nav>

          {activeTag && (
            <Link href="/writing" className="text-link writing-clear-filter">
              ← 查看全部
            </Link>
          )}
        </div>

        {articles.length ? (
          <>
            {featuredArticle && (
              <article className="featured-essay">
                <div className="featured-meta">
                  <span className="featured-issue-num" aria-hidden="true">
                    01
                  </span>
                  <span className="featured-badge">LATEST · 最新刊载</span>
                  <div className="featured-details">
                    <time dateTime={featuredArticle.date}>{featuredArticle.date.replaceAll('-', '.')}</time>
                    <span aria-hidden="true">·</span>
                    <span>约 {estimateReadingMinutes(featuredArticle.content)} 分钟</span>
                  </div>
                  {featuredArticle.tags.length > 0 && (
                    <div className="essay-tags">
                      {featuredArticle.tags.map((item) => (
                        <Link key={item} href={`/writing?tag=${encodeURIComponent(item)}`}>
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="featured-body">
                  <h2>
                    <Link href={`/articles/${featuredArticle.slug}`} className="featured-title-link">
                      {featuredArticle.title}
                    </Link>
                  </h2>
                  {featuredArticle.description && <p className="featured-desc">{featuredArticle.description}</p>}
                  <Link href={`/articles/${featuredArticle.slug}`} className="featured-read-more">
                    <span>阅读全文</span>
                    <ArrowRight aria-hidden="true" strokeWidth={1.5} className="read-more-arrow" />
                  </Link>
                </div>
              </article>
            )}

            {remainingArticles.length > 0 && (
              <div className="article-index" role="list">
                {remainingArticles.map((article, idx) => {
                  const displayIndex = showFeatured ? idx + 2 : idx + 1
                  const minutes = estimateReadingMinutes(article.content)
                  return (
                    <article className="index-row" key={article.slug} role="listitem">
                      <span className="row-number" aria-hidden="true">
                        {String(displayIndex).padStart(2, '0')}
                      </span>

                      <div className="row-content">
                        <h3>
                          <Link href={`/articles/${article.slug}`}>
                            <span className="row-title-text">{article.title}</span>
                            <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="row-arrow" />
                          </Link>
                        </h3>
                        {article.description && <p className="row-description">{article.description}</p>}
                        <div className="row-inline-meta">
                          {article.tags.map((item) => (
                            <Link
                              key={item}
                              href={`/writing?tag=${encodeURIComponent(item)}`}
                              className="row-tag-link">
                              {item}
                            </Link>
                          ))}
                          <span className="row-reading-time">约 {minutes} 分钟</span>
                          <time dateTime={article.date} className="row-date-mobile">
                            {article.date.replaceAll('-', '.')}
                          </time>
                        </div>
                      </div>

                      <div className="row-aside">
                        <time className="row-date" dateTime={article.date}>
                          {article.date.replaceAll('-', '.')}
                        </time>
                        <span className="row-aside-time">{minutes} MIN READ</span>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}

            <div className="index-footnote">
              <span>按发布日期从新到旧排列</span>
              <a href="/rss.xml" className="text-link">
                <Rss aria-hidden="true" strokeWidth={1.5} className="link-icon" />
                <span>订阅 RSS 获取更新 ↗</span>
              </a>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <p className="empty-eyebrow">ARCHIVE · 暂无收录</p>
            <h2>{activeTag ? '这个主题还没有文章。' : '文字正在路上。'}</h2>
            <p>
              {activeTag ? '试试其他主题，或回到全部文章。' : '这里将记录 AI 应用、产品构建与商业探索。欢迎下次再来。'}
            </p>
            {activeTag && (
              <Link className="text-link" href="/writing">
                查看全部文章 →
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  )
}
