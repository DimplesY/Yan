import type { Metadata } from 'next'
import { ArrowUpRight, Compass, GitFork, Layers, Star } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import { CopyCommandButton } from '@/components/copy-command-button'
import { EditorialReveal } from '@/components/editorial-motion'
import { getPortfolioProjects } from '@/lib/projects'

export const revalidate = 3600

export const metadata: Metadata = {
  title: '作品集',
  description: 'DimplesY 的开源项目与工程脚手架：包含 fastapi-ai-starter 与 uniapp-unocss-starter 等开箱即用模板。',
}

export default async function ProjectsPage() {
  const projects = await getPortfolioProjects()
  const syncedStats = projects.filter((item) => item.stats !== null)
  const totalStars = syncedStats.reduce((sum, item) => sum + (item.stats?.stars ?? 0), 0)
  const totalForks = syncedStats.reduce((sum, item) => sum + (item.stats?.forks ?? 0), 0)

  return (
    <main id="main-content" className="projects-page grid-rail-container">
      {/* 1. 建筑线条宫格作品集页头 */}
      <section className="projects-hero" aria-label="作品集页头">
        <span className="grid-crosshair grid-crosshair-bl" aria-hidden="true" />
        <span className="grid-crosshair grid-crosshair-br" aria-hidden="true" />
        <div className="projects-hero-inner">
          <EditorialReveal delay={0} y={10} className="hero-dateline">
            <span className="dateline-issue">SELECTED WORKS · 作品集</span>
            <span className="dateline-status">
              {String(projects.length).padStart(2, '0')} PROJECTS · 持续更新
            </span>
          </EditorialReveal>

          <div className="projects-hero-head">
            <EditorialReveal delay={0.06} y={16}>
              <p className="hero-kicker">Open Source &amp; Starters</p>
              <h1>
                作品集<span>.</span>
              </h1>
              <p className="projects-hero-lead">沉淀可复用的开源脚手架与个人工具，保持克制与开箱即用。</p>
            </EditorialReveal>

            <EditorialReveal delay={0.12} y={12} className="projects-hero-actions">
              <a
                href="https://github.com/DimplesY?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="outline-link">
                <SiGithub aria-hidden="true" size={14} className="link-icon" />
                <span>GitHub 全部仓库</span>
                <span aria-hidden="true">↗</span>
              </a>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 2. 三联单细线宫格统计带 */}
      <section className="projects-metrics" aria-label="作品集统计概览">
        <div className="projects-metric-cell">
          <span className="heatmap-metric-label">
            <Layers aria-hidden="true" strokeWidth={1.6} className="heatmap-metric-icon heatmap-metric-icon-accent" />
            <span>CURATED WORKS · 收录作品</span>
          </span>
          <div className="heatmap-metric-value-row">
            <strong className="heatmap-metric-primary">{String(projects.length).padStart(2, '0')}</strong>
            <span className="heatmap-range">STARTER TEMPLATES</span>
          </div>
        </div>

        <div className="projects-metric-cell">
          <span className="heatmap-metric-label">
            <Star aria-hidden="true" strokeWidth={1.5} className="heatmap-metric-icon" />
            <span>COMMUNITY · 社区反馈</span>
          </span>
          <div className="heatmap-metric-value-row">
            {syncedStats.length > 0 ? (
              <>
                <strong className="heatmap-metric-value">{totalStars} Stars</strong>
                <span className="heatmap-range">{totalForks} Forks</span>
              </>
            ) : (
              <strong className="heatmap-metric-value">Open Source</strong>
            )}
          </div>
        </div>

        <div className="projects-metric-cell">
          <span className="heatmap-metric-label">
            <Compass aria-hidden="true" strokeWidth={1.5} className="heatmap-metric-icon" />
            <span>DOMAINS · 技术方向</span>
          </span>
          <div className="heatmap-metric-value-row">
            <strong className="heatmap-metric-value">AI 后端 · 跨端应用</strong>
            <a
              href="https://github.com/DimplesY"
              target="_blank"
              rel="noopener noreferrer"
              className="heatmap-profile-link text-link">
              <SiGithub aria-hidden="true" size={13} className="link-icon" />
              <span>@DimplesY ↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. 双列线条宫格作品画廊 */}
      <section className="projects-grid" aria-label="开源作品列表">
        {projects.map((project, idx) => (
          <EditorialReveal key={project.slug} delay={0.07 * idx} y={14} className="project-card-slot">
            <article className="project-card">
              <div className="project-card-top">
                <div className="project-id-group">
                  <span className="project-index" aria-hidden="true">
                    {project.index}
                  </span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-repo-badges">
                  <span className="project-meta-chip">{project.language}</span>
                  {project.stats && (
                    <>
                      <span className="project-meta-chip" aria-label={`${project.stats.stars} 个 Star`}>
                        <Star aria-hidden="true" strokeWidth={1.5} className="size-3" />
                        <span>{project.stats.stars}</span>
                      </span>
                      <span className="project-meta-chip" aria-label={`${project.stats.forks} 个 Fork`}>
                        <GitFork aria-hidden="true" strokeWidth={1.5} className="size-3" />
                        <span>{project.stats.forks}</span>
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="project-card-body">
                <h2 className="project-title">
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="project-title-link">
                    <span>{project.name}</span>
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="project-title-arrow" />
                  </a>
                </h2>

                <p className="project-summary">{project.summary}</p>

                <ul className="project-stack-list" aria-label={`${project.name} 技术栈`}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="project-stack-tag">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-card-footer">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link project-repo-link">
                  <SiGithub aria-hidden="true" size={14} className="link-icon" />
                  <span>GitHub 仓库 ↗</span>
                </a>
                <CopyCommandButton command={project.quickStartCommand} />
              </div>
            </article>
          </EditorialReveal>
        ))}
      </section>

      {/* 4. 底部极简留白延展 */}
      <section className="projects-closing" aria-label="更多开源动态">
        <p className="projects-closing-text">更多开源模板与实验项目持续更新中</p>
        <a
          href="https://github.com/DimplesY"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link project-repo-link">
          <SiGithub aria-hidden="true" size={14} className="link-icon" />
          <span>浏览 @DimplesY 全部仓库 ↗</span>
        </a>
      </section>
    </main>
  )
}
