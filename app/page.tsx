import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { BrandSignature } from '@/components/brand-signature'
import { EditorialReveal, FolioPlate } from '@/components/editorial-motion'

type Props = { searchParams: Promise<{ tag?: string | string[] }> }

const PILLARS = [
  {
    num: '01',
    en: 'AI APPLICATIONS',
    title: 'AI 应用与工作流',
    body: '探索大模型与 Agent Skill 在真实场景中的落地方式，把 AI 从一次性问答工具演进为可复用、可沉淀的个人能力系统。',
  },
  {
    num: '02',
    en: 'INDIE PRODUCTS',
    title: '独立产品构建',
    body: '喜欢逛 GitHub、拆解优秀开源项目，更享受把技术做成能被真实使用的小而美产品——从零到一验证每一个想法。',
  },
  {
    num: '03',
    en: 'BUSINESS & NOTES',
    title: '商业探索与写作',
    body: '持续思考产品如何找到真实用户、创造可持续的商业价值，并用克制的文字记录学习、构建与每一次试错。',
  },
] as const

const STACK_GROUPS = [
  { label: 'DAILY', items: ['TypeScript', 'JavaScript', 'Python', 'Java'] },
  { label: 'EXPLORING', items: ['Rust', 'Go', 'Agent Skills', 'LLM Apps'] },
  { label: 'INTERESTS', items: ['开源生态', '独立开发', '产品设计', '商业模式'] },
] as const

export default async function HomePage({ searchParams }: Props) {
  const { tag } = await searchParams
  if (typeof tag === 'string' && tag.trim()) {
    redirect(`/writing?tag=${encodeURIComponent(tag)}`)
  }

  return (
    <main id="main-content" className="home-page">
      {/* 1. 个人封面首屏 */}
      <section className="hero-spread" aria-label="Dimples Yan 个人主页封面">
        <EditorialReveal delay={0} y={10} className="hero-dateline">
          <span className="dateline-issue">DIMPLESY · PERSONAL ATELIER</span>
          <span className="dateline-status">
            <span className="status-dot" aria-hidden="true" />
            AI APPLICATION BUILDER · BUILDING &amp; WRITING
          </span>
        </EditorialReveal>

        <div className="hero-grid">
          <div className="hero-main">
            <EditorialReveal delay={0.05} y={16}>
              <p className="hero-kicker">Hello, I&apos;m Dimples Yan</p>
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
                一名 AI 应用开发者，沉迷于开源世界与独立产品构建。我正在探索 AI 如何解决真实问题，并慢慢做出属于自己的产品。
              </p>
            </EditorialReveal>

            <EditorialReveal delay={0.25} y={16} className="hero-actions">
              <Link href="/writing" className="editorial-cta">
                <span>进入写作空间</span>
                <ArrowRight aria-hidden="true" strokeWidth={1.6} className="cta-arrow" />
              </Link>
              <Link href="/articles/about" className="outline-link">
                关于我
              </Link>
              <a
                href="https://github.com/DimplesY"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-rss-link">
                <SiGithub aria-hidden="true" size={14} />
                <span>GitHub ↗</span>
              </a>
            </EditorialReveal>
          </div>

          <FolioPlate className="hero-folio">
            <span className="folio-corner folio-corner-tl" aria-hidden="true" />
            <span className="folio-corner folio-corner-tr" aria-hidden="true" />
            <span className="folio-corner folio-corner-bl" aria-hidden="true" />
            <span className="folio-corner folio-corner-br" aria-hidden="true" />

            <div className="folio-top">
              <span className="folio-eyebrow">PROFILE · 个人名片</span>
              <span className="folio-seal" aria-hidden="true">
                DY · 26
              </span>
            </div>

            <div className="folio-signature-wrap">
              <BrandSignature className="folio-signature" />
              <p className="folio-caption">AI Builder · Indie Maker</p>
            </div>

            <dl className="folio-specs">
              <div className="folio-spec-row">
                <dt>ROLE</dt>
                <dd>AI 应用开发者 · 独立构建者</dd>
              </div>
              <div className="folio-spec-row">
                <dt>FOCUS</dt>
                <dd>AI 应用 · Agent Skills · 商业探索</dd>
              </div>
              <div className="folio-spec-row">
                <dt>STACK</dt>
                <dd>TS · Python · Java · Rust · Go</dd>
              </div>
              <div className="folio-spec-row">
                <dt>MOTTO</dt>
                <dd>持续学习，构建产品，创造真实价值</dd>
              </div>
            </dl>
          </FolioPlate>
        </div>
      </section>

      {/* 2. 核心关注方向（What I Do） */}
      <section className="profile-section" aria-labelledby="pillars-heading">
        <div className="profile-section-head">
          <span className="section-eyebrow">01 · WHAT I FOCUS ON</span>
          <h2 id="pillars-heading">我在关注与构建的事</h2>
        </div>

        <div className="pillars-grid">
          {PILLARS.map((item) => (
            <div className="pillar-item" key={item.num}>
              <div className="pillar-top">
                <span className="pillar-num" aria-hidden="true">
                  {item.num}
                </span>
                <span className="pillar-en">{item.en}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 技术与方法论图谱（Craft & Stack） */}
      <section className="profile-section" aria-labelledby="craft-heading">
        <div className="profile-section-head">
          <span className="section-eyebrow">02 · CRAFT &amp; TOOLKIT</span>
          <h2 id="craft-heading">工具、语言与探索边界</h2>
        </div>

        <div className="stack-table">
          {STACK_GROUPS.map((group) => (
            <div className="stack-row" key={group.label}>
              <span className="stack-label">{group.label}</span>
              <div className="stack-items">
                {group.items.map((tech) => (
                  <span className="stack-chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 站点漫游与联系（Explore & Connect） */}
      <section className="profile-section profile-portals" aria-label="继续探索">
        <div className="portals-grid">
          <Link href="/writing" className="portal-plate">
            <span className="portal-eyebrow">WRITING · 写作归档</span>
            <div className="portal-title-row">
              <h3>阅读我的文章与手记</h3>
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="portal-arrow" />
            </div>
            <p>按主题浏览关于 AI 应用、Agent 工具与独立产品构建的长文记录。</p>
          </Link>

          <Link href="/articles/about" className="portal-plate">
            <span className="portal-eyebrow">ABOUT · 了解更多</span>
            <div className="portal-title-row">
              <h3>关于 DimplesY 的完整自述</h3>
              <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="portal-arrow" />
            </div>
            <p>了解我的技术背景、正在做的尝试，以及为什么要建立这个独立空间。</p>
          </Link>
        </div>

        <div className="connect-strip">
          <span className="connect-label">ELSEWHERE · 在这里找到我</span>
          <div className="connect-links">
            <a
              href="https://github.com/DimplesY"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link">
              <SiGithub aria-hidden="true" size={14} />
              <span>GitHub ↗</span>
            </a>
            <a href="/rss.xml" className="text-link">
              <Rss aria-hidden="true" strokeWidth={1.5} className="size-[14px]" />
              <span>RSS 订阅 ↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
