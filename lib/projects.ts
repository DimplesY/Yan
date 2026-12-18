export interface ProjectItem {
  slug: string
  index: string
  name: string
  category: string
  repoOwner: string
  repoName: string
  repoUrl: string
  language: string
  summary: string
  stack: string[]
  quickStartCommand: string
}

export interface GitHubRepoStats {
  stars: number
  forks: number
}

export interface ProjectWithStats extends ProjectItem {
  stats: GitHubRepoStats | null
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    slug: 'fastapi-ai-starter',
    index: '01',
    name: 'fastapi-ai-starter',
    category: 'AI BACKEND',
    repoOwner: 'DimplesY',
    repoName: 'fastapi-ai-starter',
    repoUrl: 'https://github.com/DimplesY/fastapi-ai-starter',
    language: 'Python',
    summary: '面向 AI Web 应用的生产级 FastAPI 脚手架，开箱集成流式对话、JWT 双令牌认证与 pgvector。',
    stack: ['FastAPI', 'SQLModel', 'pgvector', 'Celery', 'OpenAI SDK'],
    quickStartCommand: 'git clone https://github.com/DimplesY/fastapi-ai-starter.git',
  },
  {
    slug: 'uniapp-unocss-starter',
    index: '02',
    name: 'uniapp-unocss-starter',
    category: 'CROSS-PLATFORM',
    repoOwner: 'DimplesY',
    repoName: 'uniapp-unocss-starter',
    repoUrl: 'https://github.com/DimplesY/uniapp-unocss-starter',
    language: 'TypeScript',
    summary: '基于 uni-app、Vue 3 与 UnoCSS 的精简跨端模板，一套代码覆盖小程序、H5 与 App。',
    stack: ['uni-app', 'Vue 3', 'TypeScript', 'UnoCSS', 'Vite'],
    quickStartCommand: 'npx degit DimplesY/uniapp-unocss-starter my-project',
  },
  {
    slug: 'mcp-gateway',
    index: '03',
    name: 'mcp-gateway',
    category: 'AI INFRA',
    repoOwner: 'DimplesY',
    repoName: 'mcp-gateway',
    repoUrl: 'https://github.com/DimplesY/mcp-gateway',
    language: 'Go',
    summary: '单二进制、零依赖的 MCP 聚合网关，统一聚合 stdio / HTTP / SSE 下游服务，内置安全护栏与审计日志。',
    stack: ['Go', 'MCP', 'mcp-go', 'Streamable HTTP', 'SSE'],
    quickStartCommand: 'go install github.com/DimplesY/mcp-gateway/cmd/gateway@latest',
  },
]

export function parseGitHubRepoStatsHtml(html: string): GitHubRepoStats | null {
  if (!html) return null
  const match = html.match(/"stargazerCount"\s*:\s*(\d+)[^}]*"forksCount"\s*:\s*(\d+)/)
  if (!match) return null
  const stars = Number.parseInt(match[1], 10)
  const forks = Number.parseInt(match[2], 10)
  if (!Number.isFinite(stars) || !Number.isFinite(forks)) return null
  return { stars, forks }
}

export function parseGitHubRepoStatsJson(json: unknown): GitHubRepoStats | null {
  if (!json || typeof json !== 'object') return null
  const record = json as { stargazers_count?: unknown; forks_count?: unknown }
  if (typeof record.stargazers_count !== 'number' || !Number.isFinite(record.stargazers_count)) return null
  const forks = typeof record.forks_count === 'number' && Number.isFinite(record.forks_count) ? record.forks_count : 0
  return {
    stars: Math.max(0, Math.floor(record.stargazers_count)),
    forks: Math.max(0, Math.floor(forks)),
  }
}

export async function getGitHubRepoStats(owner: string, repo: string): Promise<GitHubRepoStats | null> {
  const encodedOwner = encodeURIComponent(owner)
  const encodedRepo = encodeURIComponent(repo)

  try {
    const response = await fetch(`https://github.com/${encodedOwner}/${encodedRepo}`, {
      headers: { 'User-Agent': 'yan-site' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(7000),
    })
    if (response.ok) {
      const html = await response.text()
      const parsed = parseGitHubRepoStatsHtml(html)
      if (parsed) return parsed
    }
  } catch {
    // 主源不可达时回退到公开 API
  }

  try {
    const apiRes = await fetch(`https://api.github.com/repos/${encodedOwner}/${encodedRepo}`, {
      headers: {
        'User-Agent': 'yan-site',
        Accept: 'application/vnd.github+json',
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (apiRes.ok) {
      const data: unknown = await apiRes.json()
      const parsed = parseGitHubRepoStatsJson(data)
      if (parsed) return parsed
    }
  } catch {
    // 离线或限流时静默降级为不展示实时星标数
  }

  return null
}

export async function getPortfolioProjects(): Promise<ProjectWithStats[]> {
  return Promise.all(
    PORTFOLIO_PROJECTS.map(async (project) => ({
      ...project,
      stats: await getGitHubRepoStats(project.repoOwner, project.repoName),
    })),
  )
}
