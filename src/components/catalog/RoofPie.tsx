'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type GroupSummary = { name: string; categoriesCount: number }

// Слои кровельного пирога сверху вниз: каждая строка ведёт в свою группу каталога.
const LAYERS: { k: string; n: number; t: string; slug: string }[] = [
  { k: 'cover', n: 1, t: 'Покрытие', slug: 'krovlya' },
  { k: 'crate', n: 2, t: 'Обрешётка и основание', slug: 'drevesno-plitnye-materialy' },
  { k: 'vent', n: 3, t: 'Вентиляционный зазор', slug: 'ventilyatsiya-krovli' },
  { k: 'memb', n: 4, t: 'Мембрана', slug: 'izolyatsiya' },
  { k: 'ins', n: 5, t: 'Утеплитель', slug: 'izolyatsiya' },
  { k: 'vapor', n: 6, t: 'Пароизоляция', slug: 'izolyatsiya' },
]

const EDGES: { k: string; t: string; slug: string }[] = [
  { k: 'gutter', t: 'Водосток', slug: 'vodostoki' },
  { k: 'snow', t: 'Снегозадержатели', slug: 'snegozaderzhateli' },
  { k: 'win', t: 'Мансардные окна', slug: 'mansardnye-okna' },
]

const SLUG_BY_KEY: Record<string, string> = Object.fromEntries(
  [...LAYERS, ...EDGES].map(l => [l.k, l.slug])
)

const CRATE_X = [72, 132, 192, 252, 312, 372, 432, 492, 552]
const POSTS_X = [100, 230, 360, 490]
const VENT_POSTS_X = [96, 226, 356, 486]

function layerStyle(i: number): React.CSSProperties {
  return { ['--i' as string]: i } as React.CSSProperties
}

export function RoofPie({ groups }: { groups: Record<string, GroupSummary> }) {
  const router = useRouter()
  const [active, setActive] = useState<string | null>(null)

  const go = (k: string) => {
    const slug = SLUG_BY_KEY[k]
    if (slug && groups[slug]) router.push(`/catalog/group/${slug}`)
  }
  const layerProps = (k: string, i: number) => ({
    className: `pie-lyr${active === k ? ' on' : ''}`,
    style: layerStyle(i),
    onMouseEnter: () => setActive(k),
    onMouseLeave: () => setActive(null),
    onClick: () => go(k),
  })
  const linkProps = (k: string) => ({
    className: active === k ? 'on' : undefined,
    onMouseEnter: () => setActive(k),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(k),
    onBlur: () => setActive(null),
  })

  return (
    <div className="pie">
      <svg
        className={`pie-drawing${active ? ' has-on' : ''}`}
        viewBox="10 70 660 300"
        role="img"
        aria-label="Разрез кровельного пирога: покрытие, обрешётка, вентиляционный зазор, мембрана, утеплитель и пароизоляция. Список слоёв справа ведёт в разделы каталога."
      >
        <defs>
          <pattern id="pie-tiles" width="30" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 0v20" stroke="#0C1114" strokeWidth="1" opacity=".5" />
            <path d="M0 10h30" stroke="#0C1114" strokeWidth="1" opacity=".25" />
          </pattern>
          <pattern id="pie-wool" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <path d="M0 7h14" stroke="#8C7A3A" strokeWidth="1.2" />
          </pattern>
        </defs>
        <g transform="rotate(-11 340 210)">
          {/* 1 покрытие */}
          <g {...layerProps('cover', 5)}>
            <rect className="pie-stroke" x="60" y="130" width="540" height="20" fill="#6B7C86" />
            <rect x="60" y="130" width="540" height="20" fill="url(#pie-tiles)" />
            <g className="pie-badge"><line className="pie-leader" x1="600" y1="140" x2="620" y2="140" /><circle cx="632" cy="140" r="12" /><text x="632" y="140" transform="rotate(11 632 140)">1</text></g>
          </g>
          {/* 2 обрешётка */}
          <g {...layerProps('crate', 4)}>
            <g fill="var(--wood)">
              {CRATE_X.map(x => <rect key={x} className="pie-stroke" x={x} y="150" width="34" height="14" />)}
            </g>
            <g className="pie-badge"><line className="pie-leader" x1="600" y1="157" x2="620" y2="157" /><circle cx="632" cy="164" r="12" /><text x="632" y="164" transform="rotate(11 632 164)">2</text></g>
          </g>
          {/* 3 вентиляционный зазор */}
          <g {...layerProps('vent', 3)}>
            <rect className="pie-stroke" x="60" y="164" width="540" height="18" fill="none" strokeDasharray="5 4" />
            {VENT_POSTS_X.map(x => <rect key={x} x={x} y="164" width="14" height="18" fill="var(--wood)" />)}
            <path d="M120 173h86m-8-5 8 5-8 5M250 173h86m-8-5 8 5-8 5M380 173h86m-8-5 8 5-8 5" fill="none" stroke="var(--steel)" strokeWidth="1.5" />
            <g className="pie-badge"><line className="pie-leader" x1="600" y1="173" x2="620" y2="173" /><circle cx="632" cy="188" r="12" /><text x="632" y="188" transform="rotate(11 632 188)">3</text></g>
          </g>
          {/* 4 мембрана */}
          <g {...layerProps('memb', 2)}>
            <rect className="pie-stroke" x="60" y="182" width="540" height="5" fill="var(--membrane)" />
            <g className="pie-badge"><line className="pie-leader" x1="600" y1="184" x2="620" y2="184" /><circle cx="632" cy="212" r="12" /><text x="632" y="212" transform="rotate(11 632 212)">4</text></g>
          </g>
          {/* 5 утеплитель */}
          <g {...layerProps('ins', 1)}>
            <rect className="pie-stroke" x="60" y="187" width="540" height="64" fill="var(--wool)" />
            <rect x="60" y="187" width="540" height="64" fill="url(#pie-wool)" />
            {POSTS_X.map(x => <rect key={x} className="pie-stroke" x={x} y="187" width="24" height="64" fill="var(--wood)" />)}
            <g className="pie-badge"><line className="pie-leader" x1="600" y1="219" x2="620" y2="236" /><circle cx="632" cy="236" r="12" /><text x="632" y="236" transform="rotate(11 632 236)">5</text></g>
          </g>
          {/* 6 пароизоляция */}
          <g {...layerProps('vapor', 0)}>
            <rect className="pie-stroke" x="60" y="251" width="540" height="5" fill="var(--vapor)" />
            <rect x="60" y="256" width="540" height="12" fill="#D8D2C4" opacity=".85" />
            <g className="pie-badge"><line className="pie-leader" x1="600" y1="254" x2="620" y2="260" /><circle cx="632" cy="260" r="12" /><text x="632" y="260" transform="rotate(11 632 260)">6</text></g>
          </g>
          {/* по краям */}
          <g {...layerProps('gutter', 6)}>
            <path d="M34 236v10a24 24 0 0 0 48 0v-10" fill="none" stroke="var(--steel)" strokeWidth="5" />
          </g>
          <g {...layerProps('snow', 6)}>
            <rect x="452" y="106" width="5" height="24" fill="var(--steel)" /><rect x="520" y="106" width="5" height="24" fill="var(--steel)" /><rect x="446" y="102" width="86" height="5" fill="var(--steel)" />
          </g>
          <g {...layerProps('win', 6)}>
            <rect className="pie-stroke" x="250" y="122" width="100" height="12" fill="#C7D6DD" />
            <path d="M262 128h76" stroke="#6B7C86" strokeWidth="2" />
          </g>
        </g>
      </svg>

      <div className="pie-legend">
        <p className="pie-h">Из чего состоит кровля: слои сверху вниз</p>
        <ol>
          {LAYERS.filter(l => groups[l.slug]).map(l => (
            <li key={l.k}>
              <Link href={`/catalog/group/${l.slug}`} {...linkProps(l.k)}>
                <span className="n">{l.n}</span>
                <span className="t">{l.t}</span>
                <span className="go">{groups[l.slug].name} <b>{groups[l.slug].categoriesCount}</b></span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="pie-h gap">На кровле и по краям</p>
        <ul>
          {EDGES.filter(l => groups[l.slug]).map(l => (
            <li key={l.k}>
              <Link href={`/catalog/group/${l.slug}`} {...linkProps(l.k)}>
                <span className="t">{l.t}</span>
                <span className="go">{groups[l.slug].name} <b>{groups[l.slug].categoriesCount}</b></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
