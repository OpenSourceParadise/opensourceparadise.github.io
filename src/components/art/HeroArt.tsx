import type { CSSProperties } from 'react'
import { PALM_PATH } from './paths'

/** Gaps in the lower half of the sun: [top, height], widening towards the horizon. */
const gaps = [
  [392, 5],
  [428, 8],
  [464, 12],
  [502, 16],
  [544, 21],
]

/** Sunlight on the water: [top, height, width, horizontal shift]. */
const water = [
  [622, 13, 560, 14],
  [650, 10, 440, -20],
  [675, 8, 500, 16],
  [698, 6, 300, -24],
  [720, 5, 360, 18],
  [742, 4, 180, -16],
  [762, 3, 230, 14],
]

const symbols = [
  { text: '{ }', x: 36, y: 150, delay: 0 },
  { text: '</>', x: 672, y: 96, delay: -2 },
  { text: '( )', x: 742, y: 300, delay: -3.5 },
  { text: '=>', x: 44, y: 700, delay: -1.2 },
  { text: ';', x: 746, y: 520, delay: -4.4 },
]

export function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 780" aria-hidden="true" className={className}>
      <clipPath id="above-horizon">
        <rect width="800" height="600" />
      </clipPath>
      <g clipPath="url(#above-horizon)">
        <circle cx="400" cy="380" r="320" fill="#fff" />
        {gaps.map(([y, h]) => (
          <rect key={y} x="60" y={y} width="680" height={h} />
        ))}
      </g>
      {/* The logo's palm, in silhouette. */}
      <path d={PALM_PATH} transform="translate(150 113) scale(.46)" />
      <path d={PALM_PATH} transform="translate(735 312) scale(-.272 .272)" />
      {water.map(([y, h, w, shift], i) => (
        <rect
          key={y}
          className="ripple"
          style={{ '--shift': `${shift}px`, animationDelay: `${i * -0.7}s` } as CSSProperties}
          x={400 - w / 2}
          y={y}
          width={w}
          height={h}
          rx={h / 2}
          fill="#fff"
          opacity={0.85 - i * 0.1}
        />
      ))}
      <g fill="#7a7a7a" fontFamily="ui-monospace, Consolas, monospace" fontSize="34">
        {symbols.map((s) => (
          <text key={s.text} x={s.x} y={s.y} className="drift" style={{ animationDelay: `${s.delay}s` }}>
            {s.text}
          </text>
        ))}
      </g>
    </svg>
  )
}
