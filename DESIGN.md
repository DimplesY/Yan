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
typography:
  hero-headline:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(40px, 5.4vw, 66px)'
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: '-0.02em'
  reading-headline:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(30px, 4.2vw, 48px)'
    fontWeight: 500
    lineHeight: 1.28
    letterSpacing: '-0.02em'
  featured-title:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(26px, 3vw, 36px)'
    fontWeight: 500
    lineHeight: 1.32
    letterSpacing: '-0.015em'
  title:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: 'clamp(21px, 2.2vw, 25px)'
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Lora, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '17px'
    fontWeight: 400
    lineHeight: 1.95
  lead:
    fontFamily: "Lora, -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.9
  summary:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
    fontSize: '14.5px'
    fontWeight: 400
    lineHeight: 1.8
  metadata:
    fontFamily: "JetBrains Mono, 'SFMono-Regular', Consolas, 'Liberation Mono', monospace"
    fontSize: '12px'
    fontWeight: 400
    lineHeight: 1.6
  section-heading:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: '28px'
    fontWeight: 500
    lineHeight: 1.4
  subheading:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: '23px'
    fontWeight: 500
    lineHeight: 1.4
  minor-heading:
    fontFamily: "Cormorant Garamond, Noto Serif SC, 'Songti SC', 'STSong', Georgia, serif"
    fontSize: '19px'
    fontWeight: 500
    lineHeight: 1.4
  table:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif"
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

全站采用单列居中的杂志架构，去除工具感侧栏，改用极简悬浮顶栏与极具辨识度的个人门面首屏（Hero Spread + 扉页档案板 Folio Plate），下方衔接「主打刊载 + 编排索引」文章流。双线刊头、手写签名、衬线大标题、细腻纸面噪点与克制的微动效共同构成作者性，即便收录文章尚少，首屏与整体仍保持完整饱满的独立出版物气场。

依据为 `app/globals.css`、`app/layout.tsx`、`app/page.tsx`、`app/articles/[slug]/page.tsx`、`app/not-found.tsx` 与 `components/` 下的组件。上方 token 与源代码保持同步，运行时通过 `:root` / `.dark` CSS 变量整组切换。

**Key Characteristics:**

- **双主题温润纸墨**：深色黑曜墨纸配古铜金（`#d4a359`），浅色暖棉宣纸配松烟墨与印泥赭石（`#9e532b`）。
- **杂志级多字体编排**：`Cormorant Garamond` + `Noto Serif SC` 负责大号展示与文章标题；`Lora` + 系统中文无衬线负责中英混排长文阅读；`JetBrains Mono` 负责期号、路径、日期、阅读时长与代码。
- **独立门面首屏 + 精选文章流**：顶部悬浮毛玻璃刊头、非对称封面首屏（个人宣言 + 扉页档案板）、最新文章主打版块与精致索引行。
- **双线分隔与细腻纸感**：以 `3px double` 杂志刊头线、建筑角标、微弱纸面纹理与柔和画廊聚光建立层次，杜绝廉价霓虹与浮夸阴影。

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
| rule-strong | 刊头重线 `#413c34` / `#c5b8a4`：双线刊头与描边按钮   |
| code        | 墨底 `#161512` / 羊皮纸 `#ede5d7`：代码块背景        |
| hover       | 轻暖提亮 `#1e1c18` / `#eae1d1`：列表行与图标悬停     |

**The Semantic Pair Rule.** 所有组件必须引用语义 CSS 变量，保持同主题前景/背景配对与 AA 以上对比度，不混用亮暗两套强调色。

## Typography

- **Display Serif (`--serif-display`)**：`Cormorant Garamond`（含斜体）+ `Noto Serif SC` + 系统宋体回退，用于首屏大标题、期号斜体数字、文章主标题及正文各级标题。
- **Mixed Body Font (`--serif-body`)**：`Lora`（含斜体）+ 系统中文无衬线，浏览器逐字匹配拉丁衬线与中文无衬线，兼顾长文阅读舒适度与文学温度。
- **Mono (`--mono`)**：`JetBrains Mono` + 系统等宽字体，用于刊头期号、面包屑路径、日期、阅读时长与代码块。

## Layout

- **整体容器**：最大宽度 `1120px`，左右内边距 `clamp(20px, 4vw, 48px)`，单列居中流式布局。
- **悬浮顶栏 (`.site-header`)**：高度 `74px`（移动端 `62px`），三栏网格（左签名、中导航、右 RSS + 主题切换），半透明纸面毛玻璃叠加细底线。
- **首屏封面 (`.hero-spread`)**：顶部双线日期行（`hero-dateline`），主体采用非对称两列（`1.28fr / 0.88fr`），左列展示斜体导语、大号衬线主标题、宣言与行动按钮，右列展示带四角定位线与鼠标柔光的扉页档案板（`FolioPlate`）。
- **文章流 (`.writing-section`)**：双线刊头（标题 + 主题筛选标签）下方，默认首页视图将最新一篇呈现为两列主打版块（`.featured-essay`），其余文章以三列细线索引行（斜体序号 + 标题摘要元信息 + 右侧日期与阅读时长）排列。
- **阅读页 (`.reading-page`)**：正文阅读栏宽 `740px`（`<= 1179px` 居中最大 `780px`），视口 `>= 1180px` 时右侧呈现 `220px` 粘滞目录栏（间隔 `56px`）。

### Responsive behavior

| 范围        | 行为                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------- |
| >= 1180px   | 完整非对称封面、主打文章两列展开、文章页显示右侧粘滞目录                                 |
| 701–960px   | 首屏封面与主打文章转为纵向单列，保留扉页档案板与完整索引                                 |
| <= 700px    | 顶栏高 `62px`（签名缩小至 `24px`，主题切换收敛为纯图标按钮，隐藏顶栏 RSS 图标）；首屏字号收紧；索引行转为序号 + 内容两列并内联日期；文章页隐藏底栏签名 |

## Elevation & Depth

延续编辑出版物的平面克制，不使用高饱和投影或 3D 卡片翻转。层次由 `background`、`surface`、`code` 三档温润色面、`1px` 与 `3px double` 细线、超低透明度纸面颗粒（`.paper-grain`）、柔和环境光晕（`.ambient-backdrop`）及扉页板的鼠标跟随微光共同建立。

## Components

- **Brand signature**：定制单线手写体签名 SVG（`components/brand-signature.tsx`，致敬 antfu.me 流畅钢笔笔触与 `pathLength` / `stroke-dashoffset` 逐笔绘制动效，`prefers-reduced-motion` 下直接静态完整呈现），出现在顶栏、扉页档案板、文章结尾印记与页脚。
- **Editorial CTA / Outline link**：主行动按钮采用高对比墨底反白（悬停转为强调色并平滑右移箭头）；次行动按钮为 `rule-strong` 细描边。
- **Folio plate (`components/editorial-motion.tsx`)**：带四角定位线、印章标签与柔和指针聚光的作者档案板。
- **Featured essay & Archive row**：最新刊载带顶部 `2px` 强调色从左向右扫入动效与大号斜体期号；归档行展示斜体序号、标题、摘要、标签、阅读时长与等宽日期。
- **Code block / Reading TOC / Zoom image / Back to top / Reading progress**：保留完整无障碍与交互能力（语言头栏、长行自动换行、40 行折叠、复制反馈与降级选中、滑动目录指示条、纸面遮罩图片放大、滚动进度条），配色与圆角全面同步至 Editorial Atelier 体系。

## Interaction & Accessibility

- 全局使用 `MotionConfig reducedMotion="user"` 与 `@media (prefers-reduced-motion: reduce)`，在减少动态效果偏好下自动禁用入场位移与过渡。
- 焦点轮廓统一为 `2px solid var(--accent)`、`outline-offset: 4px`，保留跳到正文链接与完整 `aria-label` / `aria-current` 语义。
- 页面和首屏入场采用克制缓动 `cubic-bezier(0.22, 1, 0.36, 1)`，仅操作 GPU 合成属性（`opacity`、`transform`）。
