import { getGitHubContributions } from '@/lib/github'
import { GitHubHeatmap } from '@/components/github-heatmap'

export async function GitHubContributionsSection({ username = 'DimplesY' }: { username?: string }) {
  const calendar = await getGitHubContributions(username)

  if (!calendar) {
    return (
      <div className="heatmap-plate heatmap-fallback">
        <div className="heatmap-fallback-inner">
          <p className="heatmap-fallback-title">暂时无法同步 GitHub 贡献记录</p>
          <p className="heatmap-fallback-desc">当前网络环境下未能拉取最新提交数据，可以直接前往 GitHub 主页查看。</p>
        </div>
        <a
          href={`https://github.com/${encodeURIComponent(username)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-link">
          访问 @{username} ↗
        </a>
      </div>
    )
  }

  return <GitHubHeatmap calendar={calendar} />
}

export function GitHubContributionsSkeleton() {
  return (
    <div className="heatmap-plate heatmap-skeleton" aria-busy="true" aria-label="正在加载 GitHub 贡献热力图">
      <div className="heatmap-header">
        <div className="heatmap-summary">
          <span className="heatmap-skel-bar heatmap-skel-title" />
          <span className="heatmap-skel-bar heatmap-skel-sub" />
        </div>
        <div className="heatmap-stats">
          <span className="heatmap-skel-bar heatmap-skel-stat" />
        </div>
      </div>
      <div className="heatmap-skel-grid" aria-hidden="true" />
      <div className="heatmap-footer">
        <span className="heatmap-skel-bar heatmap-skel-sub" />
        <span className="heatmap-skel-bar heatmap-skel-stat" />
      </div>
    </div>
  )
}
