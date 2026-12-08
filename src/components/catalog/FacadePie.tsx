import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type GroupSummary = { name: string; categoriesCount: number }

// Слои вентилируемого фасада снаружи внутрь: каждая строка ведёт в уже существующую группу каталога.
const LAYERS: { k: string; n: number; t: string; slug: string }[] = [
  { k: 'clad', n: 1, t: 'Облицовка', slug: 'sayding' },
  { k: 'crate', n: 2, t: 'Обрешётка и вентзазор', slug: 'drevesno-plitnye-materialy' },
  { k: 'memb', n: 3, t: 'Ветрозащитная мембрана', slug: 'izolyatsiya' },
  { k: 'ins', n: 4, t: 'Утеплитель', slug: 'izolyatsiya' },
  { k: 'wall', n: 5, t: 'Стена и выравнивание', slug: 'suhie-smesi' },
]

const EDGES: { k: string; t: string; slug: string }[] = [
  { k: 'panels', t: 'Фасадные панели и плитка', slug: 'fasadnye-materialy' },
  { k: 'fix', t: 'Крепёж', slug: 'krepezh' },
]

const SLUG_BY_KEY: Record<string, string> = Object.fromEntries(
  LAYERS.map(l => [l.k, l.slug])
)

function layerStyle(i: number): React.CSSProperties {
  return { ['--i' as string]: i } as React.CSSProperties
}

export function FacadePie({ groups }: { groups: Record<string, GroupSummary> }) {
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
        viewBox="50 0 440 310"
        role="img"
        aria-label="Разрез вентилируемого фасада: облицовка, обрешётка с вентиляционным зазором, ветрозащитная мембрана, утеплитель и стена. Список слоёв ведёт в разделы каталога."
      >
        <defs>
          <pattern id="fpie-lap" width="30" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 11h30" stroke="#0C1114" strokeWidth="1" opacity=".45" />
          </pattern>
          <pattern id="fpie-wool" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <path d="M0 7h14" stroke="#8C7A3A" strokeWidth="1.2" />
          </pattern>
          <pattern id="fpie-wall" width="40" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 10h40M20 0v10M0 10v10" stroke="#0C1114" strokeWidth="1" opacity=".35" />
          </pattern>
        </defs>

        {/* 1 облицовка */}
        <g {...layerProps('clad', 4)}>
          <rect className="pie-stroke" x="100" y="50" width="30" height="200" fill="#6B7C86" />
          <rect x="100" y="50" width="30" height="200" fill="url(#fpie-lap)" />
          <g className="pie-badge"><line className="pie-leader" x1="115" y1="34" x2="115" y2="50" /><circle cx="115" cy="22" r="12" /><text x="115" y="22">1</text></g>
        </g>
        {/* 2 обрешётка и вентзазор */}
        <g {...layerProps('crate', 3)}>
          <rect className="pie-stroke" x="130" y="50" width="36" height="200" fill="none" strokeDasharray="5 4" />
          {[70, 130, 190].map(y => <rect key={y} className="pie-stroke" x="130" y={y} width="36" height="14" fill="var(--wood)" />)}
          <path d="M148 125v-38m-5 8 5-8 5 8M148 185v-38m-5 8 5-8 5 8M148 245v-38m-5 8 5-8 5 8" fill="none" stroke="var(--steel)" strokeWidth="1.5" />
          <g className="pie-badge"><line className="pie-leader" x1="148" y1="250" x2="148" y2="276" /><circle cx="148" cy="288" r="12" /><text x="148" y="288">2</text></g>
        </g>
        {/* 3 мембрана */}
        <g {...layerProps('memb', 2)}>
          <rect className="pie-stroke" x="166" y="50" width="6" height="200" fill="var(--membrane)" />
          <g className="pie-badge"><line className="pie-leader" x1="169" y1="34" x2="169" y2="50" /><circle cx="169" cy="22" r="12" /><text x="169" y="22">3</text></g>
        </g>
        {/* 4 утеплитель */}
        <g {...layerProps('ins', 1)}>
          <rect className="pie-stroke" x="172" y="50" width="90" height="200" fill="var(--wool)" />
          <rect x="172" y="50" width="90" height="200" fill="url(#fpie-wool)" />
          <g className="pie-badge"><line className="pie-leader" x1="217" y1="250" x2="217" y2="276" /><circle cx="217" cy="288" r="12" /><text x="217" y="288">4</text></g>
        </g>
        {/* 5 стена */}
        <g {...layerProps('wall', 0)}>
          <rect className="pie-stroke" x="262" y="50" width="140" height="200" fill="#8D8A82" />
          <rect x="262" y="50" width="140" height="200" fill="url(#fpie-wall)" />
          <g className="pie-badge"><line className="pie-leader" x1="332" y1="34" x2="332" y2="50" /><circle cx="332" cy="22" r="12" /><text x="332" y="22">5</text></g>
        </g>
      </svg>

      <div className="pie-legend">
        <p className="pie-h">Из чего состоит фасад: слои снаружи внутрь</p>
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
        <p className="pie-h gap">Отделка и крепёж</p>
        <ul>
          {EDGES.filter(l => groups[l.slug]).map(l => (
            <li key={l.k}>
              <Link href={`/catalog/group/${l.slug}`}>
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
