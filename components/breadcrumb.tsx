'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Breadcrumb() {
  const pathname = usePathname() ?? '/'
  const slug = pathname.startsWith('/articles/') ? decodeURIComponent(pathname.slice('/articles/'.length)) : ''
  const isAbout = slug === 'about'

  return (
    <nav className="breadcrumb" aria-label="面包屑">
      <span className="breadcrumb-prefix" aria-hidden="true">
        ~/
      </span>
      <Link href="/">dimplesy</Link>
      {!isAbout && (
        <>
          <span className="path-divider" aria-hidden="true">
            /
          </span>
          <Link href="/writing">writing</Link>
        </>
      )}
      {slug && (
        <>
          <span className="path-divider" aria-hidden="true">
            /
          </span>
          <span className="breadcrumb-current" aria-current="page">
            {slug}
          </span>
        </>
      )}
    </nav>
  )
}
