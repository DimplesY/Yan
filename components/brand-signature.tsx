// 「DimplesY」定制单线手写体签名：致敬 antfu.me 的流畅钢笔/秀丽笔笔触与逐笔绘制动效。
// 使用 pathLength="1" 配合 CSS stroke-dashoffset 实现自然书写顺序，颜色跟随 currentColor。
export function BrandSignature({
  className,
  animated = true,
}: {
  className?: string
  animated?: boolean
}) {
  return (
    <svg
      className={className}
      data-animated={animated ? 'true' : undefined}
      viewBox="0 0 310 98"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round">
      {/* 1. 大写 D 竖笔 */}
      <path
        className="sig-stroke sig-s1"
        pathLength={1}
        strokeWidth={4.4}
        d="M 33 20 C 30 35, 25 53, 21 67"
      />
      {/* 2. 大写 D 舒展弧腹 */}
      <path
        className="sig-stroke sig-s2"
        pathLength={1}
        strokeWidth={4.2}
        d="M 15 26 C 34 14, 70 15, 70 39 C 70 61, 44 71, 17 67"
      />
      {/* 3. 连笔手写 imples */}
      <path
        className="sig-stroke sig-s3"
        pathLength={1}
        strokeWidth={3.8}
        d="M 78 52 C 81 48, 84 44, 86 43 C 84 51, 81 59, 81 64 C 81 67, 85 67, 90 61 C 93 57, 97 48, 100 44 C 98 51, 96 59, 95 65 C 99 54, 106 44, 111 44 C 114 44, 111 56, 109 65 C 114 54, 121 44, 126 44 C 129 44, 126 57, 125 63 C 125 67, 130 67, 136 60 C 140 55, 144 48, 146 44 C 143 56, 139 73, 135 86 C 139 72, 143 56, 147 47 C 151 42, 162 42, 161 52 C 160 61, 150 66, 143 64 C 149 67, 158 65, 165 58 C 174 48, 187 28, 188 18 C 189 13, 183 14, 179 22 C 174 33, 168 52, 167 62 C 167 67, 172 67, 179 61 C 186 56, 195 49, 194 44 C 193 41, 186 43, 183 50 C 180 57, 182 65, 190 65 C 196 65, 202 60, 206 54 C 209 49, 213 44, 215 43 C 216 49, 222 54, 219 61 C 216 66, 208 67, 204 64 C 209 65, 215 63, 222 56"
      />
      {/* 4. 字母 i 轻点 */}
      <path
        className="sig-stroke sig-s4"
        pathLength={1}
        strokeWidth={4.6}
        d="M 88 32 C 89.5 30.5, 91.5 29.5, 92.5 29"
      />
      {/* 5. 大写 Y：清晰舒展的 V 型上叉 + 优雅下延回环收尾 */}
      <path
        className="sig-stroke sig-s5"
        pathLength={1}
        strokeWidth={4.3}
        d="M 232 22 C 234 36, 240 49, 248 49 C 258 49, 267 34, 276 17 C 266 43, 255 68, 245 86 C 239 95, 230 92, 235 82 C 242 69, 266 64, 294 59"
      />
    </svg>
  )
}
