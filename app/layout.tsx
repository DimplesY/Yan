import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Newsreader, Noto_Sans_SC, Noto_Serif_SC } from 'next/font/google'
import { BookOpen, House, Layers, Rss, UserRound } from 'lucide-react'
import { SiGithub } from '@icons-pack/react-simple-icons'
import 'react-medium-image-zoom/dist/styles.css'
import Link from 'next/link'
import { BackToTop } from '@/components/back-to-top'
import { BrandSignature } from '@/components/brand-signature'
import { MotionProvider } from '@/components/editorial-motion'
import { ReadingProgress } from '@/components/reading-progress'
import { SiteNav } from '@/components/site-nav'
import { Snowfall } from '@/components/snowfall'
import { ThemeToggle } from '@/components/theme-toggle'
import { WeChatCopyButton } from '@/components/wechat-copy-button'
import { ThemeProvider } from '@/providers/theme-provider'
import { DEFAULT_RSS_CONFIG } from '@/lib/rss-utils'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(DEFAULT_RSS_CONFIG.siteUrl),
  title: { default: 'DimplesY · 记录 · 构建', template: '%s · DimplesY' },
  description: 'AI 应用开发者，记录持续学习、独立产品构建与商业探索。',
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
}

const editorialSerif = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-editorial-serif',
  display: 'swap',
  adjustFontFallback: false,
})

const cjkSerif = Noto_Serif_SC({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cjk-serif',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})

const uiSans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ui-sans',
  display: 'swap',
  adjustFontFallback: false,
})

const cjkSans = Noto_Sans_SC({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-cjk-sans',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
  adjustFontFallback: false,
})

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-CN"
      data-scroll-behavior="smooth"
      className={`${editorialSerif.variable} ${cjkSerif.variable} ${uiSans.variable} ${cjkSans.variable} ${monoFont.variable}`}
      suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <MotionProvider>
            <a href="#main-content" className="skip-link">
              跳到正文
            </a>
            <Snowfall />
            <div className="paper-grain" aria-hidden="true" />
            <div className="editorial-shell">
              <ReadingProgress />
              <header className="site-header">
                <div className="site-header-inner">
                  <Link href="/" className="brand" aria-label="Dimples Yan 博客首页">
                    <BrandSignature className="brand-signature" />
                  </Link>
                  <SiteNav />
                  <div className="header-actions">
                    <a href="/rss.xml" className="header-icon-link" aria-label="订阅 RSS" title="订阅 RSS">
                      <Rss aria-hidden="true" strokeWidth={1.5} className="size-[15px]" />
                    </a>
                    <ThemeToggle />
                  </div>
                </div>
              </header>

              <div className="site-body">{children}</div>

              <BackToTop />

              <footer className="site-footer">
                <div className="site-footer-inner">
                  <span className="grid-crosshair grid-crosshair-tl" aria-hidden="true" />
                  <span className="grid-crosshair grid-crosshair-tr" aria-hidden="true" />
                  <div className="footer-brand-col">
                    <Link href="/" className="footer-brand" aria-label="回到 Dimples Yan 首页">
                      <BrandSignature className="footer-signature" animated={false} />
                    </Link>
                    <p className="footer-manifesto">
                      记录思考，构建产品，探索 AI 与商业的真实交点。
                    </p>
                  </div>
                  <div className="footer-meta-col">
                    <nav className="footer-links" aria-label="页脚导航">
                      <Link href="/" className="text-link">
                        <House aria-hidden="true" strokeWidth={1.5} className="link-icon" />
                        <span>主页</span>
                      </Link>
                      <Link href="/projects" className="text-link">
                        <Layers aria-hidden="true" strokeWidth={1.5} className="link-icon" />
                        <span>作品集</span>
                      </Link>
                      <Link href="/writing" className="text-link">
                        <BookOpen aria-hidden="true" strokeWidth={1.5} className="link-icon" />
                        <span>文章索引</span>
                      </Link>
                      <Link href="/articles/about" className="text-link">
                        <UserRound aria-hidden="true" strokeWidth={1.5} className="link-icon" />
                        <span>关于我</span>
                      </Link>
                      <WeChatCopyButton showIcon />
                      <a href="/rss.xml" className="text-link">
                        <Rss aria-hidden="true" strokeWidth={1.5} className="link-icon" />
                        <span>RSS 订阅 ↗</span>
                      </a>
                      <a
                        href="https://github.com/DimplesY"
                        className="text-link"
                        target="_blank"
                        rel="noopener noreferrer">
                        <SiGithub aria-hidden="true" size={14} className="link-icon" />
                        <span>GitHub ↗</span>
                      </a>
                    </nav>
                    <p className="footer-colophon">
                      <span>DIMPLESY ATELIER</span>
                      <span aria-hidden="true">·</span>
                      <span>ED. 2026</span>
                    </p>
                  </div>
                </div>
              </footer>
            </div>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
