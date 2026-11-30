import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react'
import { BrandSignature } from '@/components/brand-signature'
import { EditorialReveal, FolioPlate } from '@/components/editorial-motion'
import { getAllTags, getArticlesByTag, getListedArticles } from '@/lib/articles'
import { estimateReadingMinutes } from '@/lib/utils'

type Props = { searchParams: Promise<{ tag?: string | string[] }> }

export default async function Page({ searchParams }: Props) {
  const { tag } = await searchParams
  const activeTag = typeof tag === 'string' ? tag : ''
  const allListed = getListedArticles()
  const articles = activeTag ? getArticlesByTag(activeTag) : allListed
  const tags = getAllTags()
  const latestArticle = allListed[0] ?? null
  const showFeatured = !activeTag && articles.length > 0
  const featuredArticle = showFeatured ? articles[0] : null
  const remainingArticles = showFeatured ? articles.slice(1) : articles

  return (
    <main id="main-content" className="home-page">
      {!activeTag ? (
        <section className="hero-spread" aria-label="作者介绍与独立刊物封面">
          <EditorialReveal delay={0} y={10} className="hero-dateline">
            <span className="dateline-issue">VOL. 01 · EDITORIAL ATELIER</span>
            <span className="dateline-status">
              <span className="status-dot" aria-hidden="true" />
              AI APPLICATION BUILDER · WRITING &amp; CRAFT
            </span>
          </EditorialReveal>

          <div className="hero-grid">
            <div className="hero-main">
              <EditorialReveal delay={0.05} y={16}>
                <p className="hero-kicker">Dimples Yan — 独立构建手记</p>
              </EditorialReveal>

              <EditorialReveal delay={0.11} y={20}>
                <h1 className="hero-title">
                  以思考<em>构筑</em>产品，
                  <br />
                  用文字留住演进<span className="hero-period">.</span>
                </h1>
              </EditorialReveal>

              <EditorialReveal delay={0.18} y={18}>
                <p className="hero-lead">
                  一名 AI 应用开发者。在这里记录持续学习、独立产品构建与商业探索——把学到的技术做成能解决真实问题的产品。
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.25} y={16} className="hero-actions">
                {latestArticle && (
                  <Link href={`/articles/${latestArticle.slug}`} className="editorial-cta">
                    <span>阅读最新刊载</span>
                    <ArrowRight aria-hidden="true" strokeWidth={1.6} className="cta-arrow" />
                  </Link>
                )}
                <Link href="/articles/about" className="outline-link">
                  关于作者
                </Link>
                <a href="/rss.xml" className="hero-rss-link">
                  <Rss aria-hidden="true" strokeWidth={1.5} className="size-[14px]" />
                  <span>RSS</span>
                </a>
              </EditorialReveal>
            </div>

            <FolioPlate className="hero-folio">
              <span className="folio-corner folio-corner-tl" aria-hidden="true" />
              <span className="folio-corner folio-corner-tr" aria-hidden="true" />
              <span className="folio-corner folio-corner-bl" aria-hidden="true" />
              <span className="folio-corner folio-corner-br" aria-hidden="true" />

              <div className="folio-top">
                <span className="folio-eyebrow">COLOPHON · 扉页档案</span>
                <span className="folio-seal" aria-hidden="true">
                  DY · 26
                </span>
              </div>

              <div className="folio-signature-wrap">
                <BrandSignature className="folio-signature" />
                <p className="folio-caption">Independent Digital Journal</p>
              </div>

              <dl className="folio-specs">
                <div className="folio-spec-row">
                  <dt>FOCUS</dt>
                  <dd>AI 应用 · Agent Skills · 独立产品</dd>
                </div>
                <div className="folio-spec-row">
                  <dt>STACK</dt>
                  <dd>TypeScript · Python · Java · Rust · Go</dd>
                </div>
                <div className="folio-spec-row">
                  <dt>ARCHIVE</dt>
                  <dd>{allListed.length} 篇收录 · 持续更新</dd>
                </div>
                {latestArticle && (
                  <div className="folio-spec-row folio-spec-latest">
                    <dt>LATEST</dt>
                    <dd>
                      <Link href={`/articles/${latestArticle.slug}`} className="folio-latest-link">
                        <span>{latestArticle.title}</span>
                        <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="folio-latest-icon" />
                      </Link>
                    </dd>
                  </div>
                )}
              </dl>
            </FolioPlate>
          </div>
        </section>
      ) : (
        <section className="topic-banner page-enter" aria-label="当前主题筛选">
          <div className="topic-banner-meta">
            <span>ARCHIVE FILTER · 主题归档</span>
            <Link href="/" className="text-link">
              ← 返回全部文章
            </Link>
          </div>
          <h1>
            {activeTag}
            <span>.</span>
          </h1>
        </section>
      )}

      <section className="writing-section" aria-label="文章索引">
        <div className="writing-masthead">
          <div className="writing-masthead-title">
            <span className="section-eyebrow">SELECTED WRITING · 刊载目录</span>
            <h2>{activeTag ? `${activeTag} 相关文章` : '近期文章'}</h2>
          </div>

          <nav className="topic-tabs" aria-label="按主题浏览">
            <Link
              href="/"
              className={!activeTag ? 'current' : undefined}
              aria-current={!activeTag ? 'page' : undefined}>
              全部
            </Link>
            {tags.map((item) => (
              <Link
                key={item}
                href={`/?tag=${encodeURIComponent(item)}`}
                className={item === activeTag ? 'current' : undefined}
                aria-current={item === activeTag ? 'page' : undefined}>
                {item}
              </Link>
            ))}
          </nav>
        </div>

        {articles.length ? (
          <>
            {featuredArticle && (
              <article className="featured-essay">
                <div className="featured-meta">
                  <span className="featured-issue-num" aria-hidden="true">
                    01
                  </span>
                  <span className="featured-badge">FEATURED · 最新刊载</span>
                  <div className="featured-details">
                    <time dateTime={featuredArticle.date}>{featuredArticle.date.replaceAll('-', '.')}</time>
                    <span aria-hidden="true">·</span>
                    <span>约 {estimateReadingMinutes(featuredArticle.content)} 分钟</span>
                  </div>
                  {featuredArticle.tags.length > 0 && (
                    <div className="essay-tags">
                      {featuredArticle.tags.map((item) => (
                        <Link key={item} href={`/?tag=${encodeURIComponent(item)}`}>
                          {item}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="featured-body">
                  <h3>
                    <Link href={`/articles/${featuredArticle.slug}`} className="featured-title-link">
                      {featuredArticle.title}
                    </Link>
                  </h3>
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
                            <Link key={item} href={`/?tag=${encodeURIComponent(item)}`} className="row-tag-link">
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
                订阅 RSS 获取更新 ↗
              </a>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <p className="empty-eyebrow">ARCHIVE · 暂无收录</p>
            <h3>{activeTag ? '这个主题还没有文章。' : '文字正在路上。'}</h3>
            <p>
              {activeTag ? '试试其他主题，或回到全部文章。' : '这里将记录 AI 应用、产品构建与商业探索。欢迎下次再来。'}
            </p>
            {activeTag && (
              <Link className="text-link" href="/">
                查看全部文章 →
              </Link>
            )}
          </div>
        )}
      </section>
    </main>
  )
}
