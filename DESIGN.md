---
name: 'DimplesY'
description: 'Editorial Atelier：独立数字出版物与个人构建手记。'
colors:
  'light-background': '#f6f1e8'
  'light-surface': '#efe8dc'
  'light-foreground': '#1c1915'
  'light-sidebar': '#eee7da'
  'light-muted': '#635b50'
  'light-accent': '#9e532b'
  'light-active': '#1c1915'
  'light-active-text': '#f6f1e8'
  'light-rule': '#ddd4c5'
  'light-rule-strong': '#c5b8a4'
  'light-code': '#ede5d7'
  'light-hover': '#eae1d1'
  'light-syntax-comment': '#766d60'
  'light-syntax-keyword': '#8b4520'
  'light-syntax-string': '#3a643d'
  'light-syntax-function': '#235a78'
  'light-syntax-number': '#9f4722'
  'light-syntax-property': '#7d3e57'
  'light-heat-0': '#e7dfd1'
  'light-heat-1': '#dec4b1'
  'light-heat-2': '#cb9879'
  'light-heat-3': '#b56e49'
  'light-heat-4': '#9e532b'
  'dark-background': '#10100e'
  'dark-surface': '#171613'
  'dark-foreground': '#f2ede4'
  'dark-sidebar': '#141310'
  'dark-muted': '#9d9588'
  'dark-accent': '#d4a359'
  'dark-active': '#d4a359'
  'dark-active-text': '#10100e'
  'dark-rule': '#2a2722'
  'dark-rule-strong': '#413c34'
  'dark-code': '#161512'
  'dark-hover': '#1e1c18'
  'dark-syntax-comment': '#877f72'
  'dark-syntax-keyword': '#d4a359'
  'dark-syntax-string': '#9ab88a'
  'dark-syntax-function': '#8db9c9'
  'dark-syntax-number': '#d99270'
  'dark-syntax-property': '#cda0b3'
  'dark-heat-0': '#1c1a16'
  'dark-heat-1': '#3e3322'
  'dark-heat-2': '#6d5631'
  'dark-heat-3': '#a27d42'
  'dark-heat-4': '#d4a359'
typography:
  hero-headline:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(40px, 5.4vw, 64px)'
    fontWeight: 500
    lineHeight: 1.24
    letterSpacing: '-0.015em'
  reading-headline:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(30px, 4vw, 46px)'
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: '-0.015em'
  featured-title:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(26px, 3vw, 36px)'
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: '-0.015em'
  title:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(21px, 2.2vw, 25px)'
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Newsreader, Noto Sans SC, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '17px'
    fontWeight: 400
    lineHeight: 1.95
  lead:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.9
  summary:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '14.5px'
    fontWeight: 400
    lineHeight: 1.8
  metadata:
    fontFamily: "JetBrains Mono, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace"
    fontSize: '12px'
    fontWeight: 400
    lineHeight: 1.6
  section-heading:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: '28px'
    fontWeight: 500
    lineHeight: 1.4
  subheading:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: '23px'
    fontWeight: 500
    lineHeight: 1.4
  minor-heading:
    fontFamily: "Newsreader, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: '19px'
    fontWeight: 500
    lineHeight: 1.4
  table:
    fontFamily: "Inter, Noto Sans SC, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '15px'
    fontWeight: 400
    lineHeight: 1.75
rounded:
  'sm': '2px'
  'md': '3px'
spacing:
  '2': '8px'
  '3': '12px'
  '4': '16px'
  '6': '24px'
  '10': '40px'
  '16': '64px'
components:
  editorial-cta:
    backgroundColor: '{colors.dark-foreground}'
    textColor: '{colors.dark-background}'
    rounded: '{rounded.md}'
    padding: '12px 22px'
  theme-toggle:
    backgroundColor: 'transparent'
    textColor: '{colors.dark-foreground}'
    borderColor: '{colors.dark-rule}'
    rounded: '{rounded.md}'
    padding: '7px 12px'
  outline-link:
    backgroundColor: 'transparent'
    textColor: '{colors.dark-foreground}'
    borderColor: '{colors.dark-rule-strong}'
    rounded: '{rounded.md}'
    padding: '12px 20px'
  folio-plate:
    backgroundColor: '{colors.dark-surface}'
    borderColor: '{colors.dark-rule}'
    rounded: '{rounded.md}'
    padding: '28px 28px 24px'
  featured-essay:
    backgroundColor: '{colors.dark-surface}'
    borderColor: '{colors.dark-rule}'
    rounded: '{rounded.md}'
    padding: '44px 36px'
  article-row:
    padding: '30px 12px'
  code-block:
    backgroundColor: '{colors.dark-code}'
    textColor: '{colors.dark-foreground}'
    borderColor: '{colors.dark-rule}'
    rounded: '{rounded.md}'
    padding: '20px 22px'
  code-copy:
    backgroundColor: '{colors.dark-code}'
    textColor: '{colors.dark-muted}'
    borderColor: '{colors.dark-rule}'
    rounded: '{rounded.md}'
    padding: '3px 8px'
---

# Design System: DimplesY

## Overview

**Creative North Star: "Editorial Atelier · 独立数字出版物"**

一座具有独立刊物质感的个人写作与产品构建空间。深色主题（默认）以「深夜墨纸与古铜金」呈现沉静、温润的夜读画廊氛围；浅色主题以「宣纸与松烟墨」配赭石印泥红，还原独立纸本杂志的克制优雅。

全站采用单列居中的画廊级留白与建筑线条宫格（Architectural Line Grid）架构，去除工具感侧栏，改用极简悬浮顶栏，并以贯穿顶栏、正文与页脚的 `1120px` 连续左右纵轨、横竖交点 `+` 十字刻度与首屏极浅哑光制图方格建立秩序。**首页（`/`）采用大块留白的两段式个人主页设计**：上方为左对齐的非对称封面宣言（右侧留出克制的呼吸负空间，不堆砌卡片或标签墙），下方以单细线宫格三联指标带（年度热度 `xx.x°`、活跃天数、最长连续）与通透 GitHub 热度热力图衔接；**文章归档与主题筛选独立承载于 `/writing`**（主打最新刊载 + 编排索引行），「关于我」完整自述位于 `/articles/about`。极细单线宫格、手写签名、衬线大标题、细腻纸面噪点与大面积留白共同构成作者性。

依据为 `app/globals.css`、`app/layout.tsx`、`app/page.tsx`、`app/writing/page.tsx`、`app/articles/[slug]/page.tsx`、`app/not-found.tsx` 与 `components/` 下的组件。上方 token 与源代码保持同步，运行时通过 `:root` / `.dark` CSS 变量整组切换。

**Key Characteristics:**

- **双主题温润纸墨**：深色黑曜墨纸配古铜金（`#d4a359`），浅色暖棉宣纸配松烟墨与印泥赭石（`#9e532b`）。
- **杂志级多字体编排**：`Newsreader`（光学字号可变衬线）+ `Noto Serif SC` 负责大号展示与文章标题，中英光学字重协调且避免对中文宋体施加伪斜体；`Inter` + `Noto Sans SC` 负责清晰统一的界面与导语；`Newsreader` + `Noto Sans SC` 负责中英混排长文正文；`JetBrains Mono` 负责期号、路径、日期、阅读时长与代码。
- **画廊留白个人主页与写作空间分离**：`/` 仅保留大留白封面宣言、静默链接行（写作空间、关于我、GitHub、微信公众号一键复制）与无框 GitHub 热力图；`/writing` 为独立文章归档页，`/articles/[slug]` 为长文阅读页。
- **建筑线条宫格与纯净哑光纸感**：参考 Vite 文档站的线条宫格结构，以贯穿全站的 `1px` 连续左右纵轨、横竖交点 `+` 十字刻度、首屏 `64px` 哑光制图细格与热力图三联细线指标格建立克制的工程秩序，不使用背景光晕渐变、堆砌卡片、粗重双线或浮夸阴影。

## Colors

强调色承担方向引导、刊号印记、悬停点亮与阅读锚点；语法高亮色仅在代码块内使用。

### Primary

- **古铜金 / 印泥赭石**：对应 `dark-accent`（`#d4a359`）/ `light-accent`（`#9e532b`），用于斜体强调词、标题句点、导航当前项、主打文章期号与顶边扫线、正文链接、引用竖线、焦点轮廓与目录滑条。
- **选中底色与墨色**：对应 `active` / `active-text`，用于文本选区与按钮悬停反色。

### Neutral

| 角色后缀    | 视觉名称与用途                                       |
| ----------- | ---------------------------------------------------- |
| background  | 深夜墨纸 `#10100e` / 暖棉宣纸 `#f6f1e8`：主画布      |
| surface     | 压纹托底 `#171613` / 浅米纸托 `#efe8dc`：扉页板与主打版块 |
| foreground  | 骨白暖墨 `#f2ede4` / 松烟深墨 `#1c1915`：主要内容    |
| muted       | 暖灰石 `#9d9588` / 褐灰墨 `#635b50`：摘要、日期、元信息 |
| rule        | 浅纸折线 `#2a2722` / `#ddd4c5`：常规分隔线           |
| rule-strong | 强调细线 `#413c34` / `#c5b8a4`：描边按钮与卡片悬停边框 |
| code        | 墨底 `#161512` / 羊皮纸 `#ede5d7`：代码块背景        |
| hover       | 轻暖提亮 `#1e1c18` / `#eae1d1`：列表行与图标悬停     |

**The Semantic Pair Rule.** 所有组件必须引用语义 CSS 变量，保持同主题前景/背景配对与 AA 以上对比度，不混用亮暗两套强调色。

## Typography

- **Display Serif (`--serif-display`)**：`Newsreader`（含真斜体与 `opsz` 光学字号）+ `Noto Serif SC` + 系统宋体回退，用于首屏大标题、期号斜体数字、文章主标题及正文各级标题。中文强调词保持正体（不施加浏览器伪斜体），通过强调色与字重区分。
- **UI Sans (`--sans`)**：`Inter`（开启 `cv02`/`cv03`/`cv04`/`cv11` 字形特性与 `font-optical-sizing: auto`）+ `Noto Sans SC` + 系统中文无衬线，用于导航、导语、摘要、按钮及卡片正文，跨 macOS / Windows 保持统一质感。
- **Mixed Reading Body (`--serif-body`)**：`Newsreader` + `Noto Sans SC` + 系统中文无衬线，用于文章长文正文：拉丁字母与数字走 `Newsreader` 衬线，中文走清晰无衬线，兼顾技术文章的易读性与出版物温度。
- **Mono (`--mono`)**：`JetBrains Mono` + 系统等宽字体，用于刊头期号、面包屑路径、日期（`tabular-nums`）、阅读时长与代码块。

## Layout

- **整体容器与连续线条宫格**：全站统一使用 `--container-max: 1120px` 与左右内边距 `--container-pad: clamp(20px, 4vw, 48px)`。在视口 `> 700px` 时，顶栏（`.site-header-inner`）、个人主页（`.home-page`）、作品集页（`.projects-page`）、写作归档页（`.writing-page`）、文章阅读页（`.reading-page`）、404 页（`.not-found-page`）与页脚（`.site-footer-inner`）均带有贯穿到底的左右 `1px solid var(--rule)` 结构纵轨；首屏底轨、作品展板底轨与页脚顶轨交点处点缀 `11px` 细线 `+` 十字刻度（`.grid-crosshair`）。
- **悬浮顶栏 (`.site-header`)**：高度 `74px`（移动端 `62px`），三栏网格（左签名、中导航含主页/作品/文章/关于/GitHub、右 RSS + 主题切换），97% 不透明纸面毛玻璃叠加细底线。
- **个人主页（`/`）**：两段式大留白宫格编排——上方 `.hero-gallery` 在极浅 `64px × 64px` 哑光制图方格底纹上呈现左对齐宣言（内容最大宽 `680px`，右侧自然留空）与精简链接行（写作空间 CTA、作品集、关于我、GitHub、公众号一键复制）；下方 `.activity-gallery` 以三联单细线宫格指标条（`.heatmap-metrics`）与全宽通透的 GitHub 热度热力图组成。访问旧的 `/?tag=...` 链接时自动重定向至 `/writing?tag=...`。
- **作品集页（`/projects`）**：沿用连续纵轨与首屏 `64px` 哑光制图底纹，上方为简洁页头与三联单细线统计带（`.projects-metrics`：收录作品数、实时 GitHub Star/Fork 总数、技术方向）；主体以克制留白的双列单细线宫格画廊（`.projects-grid` / `.project-card`，悬停顶部 `2px` 强调色扫入）陈列每个项目，仅保留编号、实时星标芯片、一句话简介、核心技术栈标签与「GitHub 仓库 / 一键复制启动命令」底栏。
- **文章归档页（`/writing`）**：独立写作页头 + 主题筛选标签，默认视图将最新一篇呈现为两列主打版块（`.featured-essay`），其余文章以三列细线索引行（斜体序号 + 标题摘要元信息 + 右侧日期与阅读时长）排列。
- **阅读页 (`.reading-page`)**：与全站共享 `1120px` 统一容器宽度；文章不含目录（标题少于 3 个）时正文与代码块直接对齐全站左右基准线；标题达到 3 个以上且视口 `>= 1180px` 时（`data-has-toc="true"`）在同宽容器内分为 `minmax(0, 1fr)` 正文 + `56px` 间隔 + `220px` 右侧粘滞目录栏。

### Responsive behavior

| 范围        | 行为                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------- |
| >= 1180px   | 大留白非对称个人主页、主打文章两列展开、文章页有目录时显示右侧粘滞目录                   |
| 701–960px   | 主打文章转为纵向单列，保留大留白首屏与全宽无滚动条热力图                                 |
| <= 700px    | 顶栏高 `62px`（签名缩小至 `24px`，主题切换收敛为纯图标按钮，隐藏顶栏 RSS 与 GitHub 外链）；隐藏外侧纵轨与交点十字刻度；首屏留白与字号收紧；热力图三联指标格折为单列，热力图内部可轻扫且隐藏滚动条；索引行转为序号 + 内容两列并内联日期；文章页隐藏底栏签名 |

## Elevation & Depth

延续编辑出版物的平面克制，不使用装饰性背景渐变、光晕、高饱和投影、粗重双线或 3D 翻转。层次由大块留白、纯粹哑光的 `background` / `surface` / `code` 三档温润色面、`1px` 单细线与超低透明度纸面颗粒（`.paper-grain`）共同建立。

## Components

- **Brand signature**：定制单线手写体签名 SVG（`components/brand-signature.tsx`，致敬 antfu.me 流畅钢笔笔触与 `pathLength` / `stroke-dashoffset` 逐笔绘制动效，`prefers-reduced-motion` 下直接静态完整呈现），出现在顶栏、文章结尾印记与页脚。
- **Editorial CTA / Outline link**：主行动按钮采用高对比墨底反白（悬停转为强调色并平滑右移箭头）；次行动按钮为 `rule-strong` 细描边。
- **Snowfall (`components/snowfall.tsx`)**：全站克制的冬日落雪画布层（`position: fixed; pointer-events: none; z-index: 35`），以三层景深轻缓飘落并随深/浅主题自动切换色温（深色墨夜为暖骨白与少量古铜微光，浅色宣纸为柔和灰褐与赭石微点）；页面后台时自动暂停渲染，`prefers-reduced-motion: reduce` 下完全关闭。
- **WeChatCopyButton (`components/wechat-copy-button.tsx`) & 链接图标规范**：页脚导航（主页、文章索引、关于我、微信公众号、RSS、GitHub）、首页链接行、顶栏 GitHub 外链与热力图指标标题统一搭配 `14px` / `13px` 细线图标（`lucide-react` `strokeWidth={1.5}` 与 `@icons-pack/react-simple-icons` 品牌图标，默认 `opacity: 0.78`，悬停提亮至 `1`）；公众号按钮（`编程进阶录`）支持一键复制、内联状态切换与无障碍播报。
- **GitHubHeatmap (`components/github-heatmap.tsx` / `components/github-contributions.tsx`)**：在服务端按小时增量缓存（`revalidate: 3600`）拉取 GitHub 贡献日历，在 `lib/github.ts` 中内部换算为单日热度（`0°–100°`）与年度综合热度（`0.0°–100.0°`），页面不展示计算公式，以三联单细线宫格指标条（年度热度、活跃天数、最长连续）与同主题 5 级暖色阶（`--heat-0..4`）呈现；支持鼠标悬停、点击与键盘焦点检查每日热度读数（`YYYY.MM.DD · xx 度`），图例以 `0°–100°` 标识，隐藏所有横向滚动条并在移动端支持轻扫且自动定位至近期月份，离线时降级为静态直链卡片。
- **Project Gallery Card & CopyCommandButton (`app/projects/page.tsx` / `components/copy-command-button.tsx`)**：服务端按小时缓存（`revalidate = 3600`）同步仓库 Star/Fork 数据（离线自动静默降级），每件作品以双列单细线宫格卡片克制呈现，底栏提供 GitHub 源码入口与轻量一键复制启动命令按钮。
- **Featured essay & Archive row**：最新刊载带顶部 `2px` 强调色从左向右扫入动效与大号斜体期号；归档行展示斜体序号、标题、摘要、标签、阅读时长与等宽日期。
- **Code block / Reading TOC / Zoom image / Back to top / Reading progress**：保留完整无障碍与交互能力（语言头栏、长行自动换行、40 行折叠、复制反馈与降级选中、滑动目录指示条、纸面遮罩图片放大、滚动进度条），配色与圆角全面同步至 Editorial Atelier 体系。

## Interaction & Accessibility

- 全局使用 `MotionConfig reducedMotion="user"` 与 `@media (prefers-reduced-motion: reduce)`，在减少动态效果偏好下自动禁用入场位移与过渡。
- 焦点轮廓统一为 `2px solid var(--accent)`、`outline-offset: 4px`，保留跳到正文链接与完整 `aria-label` / `aria-current` 语义。
- 页面和首屏入场采用克制缓动 `cubic-bezier(0.22, 1, 0.36, 1)`，仅操作 GPU 合成属性（`opacity`、`transform`）。
