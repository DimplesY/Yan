import { Suspense } from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, Layers, UserRound } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { EditorialReveal } from '@/components/editorial-motion'
import { GitHubContributionsSection, GitHubContributionsSkeleton } from '@/components/github-contributions'
import { WeChatCopyButton } from '@/components/wechat-copy-button'

type Props = { searchParams: Promise<{ tag?: string | string[] }> }

export default async function HomePage({ searchParams }: Props) {
  const { tag } = await searchParams
  if (typeof tag === 'string' && tag.trim()) {
    redirect(`/writing?tag=${encodeURIComponent(tag)}`)
  }

  return (
    <main id="main-content" className="home-page grid-rail-container">
      {/* 1. 大留白线条宫格个人封面 */}
      <section className="hero-gallery" aria-label="Dimples Yan 个人主页封面">
        <span className="grid-crosshair grid-crosshair-bl" aria-hidden="true" />
        <span className="grid-crosshair grid-crosshair-br" aria-hidden="true" />
        <div className="hero-gallery-inner">
          <EditorialReveal delay={0} y={12}>
            <p className="hero-kicker">Hello, I&apos;m Dimples Yan</p>
          </EditorialReveal>

          <EditorialReveal delay={0.08} y={18}>
            <h1 className="hero-title">
              以思考<em>构筑</em>产品，
              <br />
              用文字留住演进<span className="hero-period">.</span>
            </h1>
          </EditorialReveal>

          <EditorialReveal delay={0.16} y={16}>
            <p className="hero-lead">
              AI 应用开发者，沉迷于开源与独立产品构建。探索 AI 如何解决真实问题，慢慢做出属于自己的产品。
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.24} y={14} className="hero-links-row">
            <Link href="/writing" className="editorial-cta">
              <span>进入写作空间</span>
              <ArrowRight aria-hidden="true" strokeWidth={1.6} className="cta-arrow" />
            </Link>
            <Link href="/projects" className="text-link hero-quiet-link">
              <Layers aria-hidden="true" strokeWidth={1.5} className="link-icon" />
              <span>作品集</span>
            </Link>
            <Link href="/articles/about" className="text-link hero-quiet-link">
              <UserRound aria-hidden="true" strokeWidth={1.5} className="link-icon" />
              <span>关于我</span>
            </Link>
            <a
              href="https://github.com/DimplesY"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link hero-quiet-link">
              <SiGithub aria-hidden="true" size={14} className="link-icon" />
              <span>GitHub ↗</span>
            </a>
            <WeChatCopyButton label="公众号 · 编程进阶录" showIcon className="hero-quiet-link" />
          </EditorialReveal>
        </div>
      </section>

      {/* 2. 线条宫格 · GitHub 创作热度热力图 */}
      <section className="activity-gallery" aria-labelledby="activity-heading">
        <h2 id="activity-heading" className="sr-only">
          GitHub 创作热度热力图
        </h2>
        <Suspense fallback={<GitHubContributionsSkeleton />}>
          <GitHubContributionsSection username="DimplesY" />
        </Suspense>
      </section>
    </main>
  )
}
