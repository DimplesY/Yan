import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { BrandSignature } from '@/components/brand-signature'
import { Breadcrumb } from '@/components/breadcrumb'
import { CodeBlock } from '@/components/code-block'
import { MarkdownCode, readCodeChild } from '@/components/markdown-code'
import { TableOfContents } from '@/components/table-of-contents'
import { ZoomImage } from '@/components/zoom-image'
import { getAllArticles, getArticleBySlug } from '@/lib/articles'
import { extractHeadings, headingText, slugifyHeading } from '@/lib/toc'
import { estimateReadingMinutes } from '@/lib/utils'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return getAllArticles().map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/articles/${article.slug}` },
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const headings = extractHeadings(article.content)
  const hasToc = headings.length >= 3
  const readingMinutes = estimateReadingMinutes(article.content)
  // 与 extractHeadings 同源的去重规则：同名标题按出现顺序追加序号，保证锚点与目录一致
  const seenAnchors = new Map<string, number>()
  const anchorFor = (children: ReactNode) => {
    const base = slugifyHeading(headingText(children).trim())
    const count = seenAnchors.get(base) ?? 0
    seenAnchors.set(base, count + 1)
    return count ? `${base}-${count}` : base
  }

  return (
    <main id="main-content" className="reading-page page-enter" data-has-toc={hasToc ? 'true' : undefined}>
      <div className="reading-topbar">
        <Link href={article.unlisted ? '/' : '/writing'} className="text-link back-link">
          {article.unlisted ? '← 返回主页' : '← 文章索引'}
        </Link>
        <Breadcrumb />
      </div>

      <TableOfContents headings={headings} />

      <article className="reading-article">
        <header className="reading-header">
          <div className="article-meta">
            {article.tags.length > 0 && (
              <div className="article-meta-tags">
                {article.tags.map((item) =>
                  article.unlisted ? (
                    <span key={item} className="meta-tag-chip">
                      {item}
                    </span>
                  ) : (
                    <Link key={item} href={`/writing?tag=${encodeURIComponent(item)}`} className="meta-tag-chip">
                      {item}
                    </Link>
                  ),
                )}
              </div>
            )}
            <div className="article-meta-info">
              <time dateTime={article.date}>{article.date.replaceAll('-', '.')}</time>
              <span aria-hidden="true">·</span>
              <span className="article-meta-time">约 {readingMinutes} 分钟阅读</span>
            </div>
          </div>

          <h1>{article.title}</h1>
          {article.description && <p className="reading-description">{article.description}</p>}

          <div className="byline">
            <span className="byline-author">DimplesY</span>
            <span className="byline-divider" aria-hidden="true">
              /
            </span>
            <span>AI 应用开发者</span>
          </div>
        </header>

        <div className="article-body">
          <Markdown
            remarkPlugins={[remarkGfm]}
            components={{
              h2: ({ children }) => <h2 id={anchorFor(children)}>{children}</h2>,
              // react-markdown 会把 hast 节点塞进 props，渲染前必须摘掉
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              img: ({ node, ...props }) => <ZoomImage {...props} />,
              h3: ({ children }) => <h3 id={anchorFor(children)}>{children}</h3>,
              code: MarkdownCode,
              pre: ({ children }) => {
                const { language, source } = readCodeChild(children)
                return (
                  <CodeBlock language={language} source={source}>
                    {children}
                  </CodeBlock>
                )
              },
              table: ({ children }) => (
                <div className="table-scroll" tabIndex={0} role="region" aria-label="文章表格">
                  <table>{children}</table>
                </div>
              ),
            }}>
            {article.content}
          </Markdown>
        </div>
      </article>

      <footer className="reading-end">
        <div className="reading-end-ornament" aria-hidden="true">
          <span className="ornament-line" />
          <span className="ornament-mark">✦</span>
          <span className="ornament-line" />
        </div>
        <div className="reading-end-bar">
          {article.unlisted ? (
            <>
              <Link className="text-link" href="/">
                ← 返回主页
              </Link>
              <BrandSignature className="reading-end-signature" animated={false} />
              <Link className="text-link" href="/writing">
                进入写作空间 →
              </Link>
            </>
          ) : (
            <>
              <Link className="text-link" href="/writing">
                ← 返回文章索引
              </Link>
              <BrandSignature className="reading-end-signature" animated={false} />
              <Link className="text-link" href="/">
                回到主页 →
              </Link>
            </>
          )}
        </div>
      </footer>
    </main>
  )
}
