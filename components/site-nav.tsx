'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SiGithub } from '@icons-pack/react-simple-icons'

export function SiteNav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isProjects = pathname === '/projects' || pathname.startsWith('/projects/')
  const isAbout = pathname === '/articles/about'
  const isWriting = pathname === '/writing' || (pathname.startsWith('/articles/') && !isAbout)

  return (
    <nav className="site-nav" aria-label="主导航">
      <Link href="/" className={isHome ? 'active' : undefined} aria-current={isHome ? 'page' : undefined}>
        主页
      </Link>
      <Link
        href="/projects"
        className={isProjects ? 'active' : undefined}
        aria-current={isProjects ? 'page' : undefined}>
        作品
      </Link>
      <Link
        href="/writing"
        className={isWriting ? 'active' : undefined}
        aria-current={isWriting ? 'page' : undefined}>
        文章
      </Link>
      <Link
        href="/articles/about"
        className={isAbout ? 'active' : undefined}
        aria-current={isAbout ? 'page' : undefined}>
        关于
      </Link>
      <a href="https://github.com/DimplesY" target="_blank" rel="noopener noreferrer" className="nav-ext-link">
        <SiGithub aria-hidden="true" size={13} className="link-icon" />
        <span>GitHub</span>
        <span aria-hidden="true" className="nav-external">
          ↗
        </span>
      </a>
    </nav>
  )
}
