import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type GroupSummary = { name: string; categoriesCount: number }

// Что есть на участке: каждая строка ведёт в уже существующую группу каталога.
const ITEMS: { k: string; n: number; t: string; slug: string }[] = [
  { k: 'fence', n: 1, t: 'Забор', slug: 'zabory' },
  { k: 'paving', n: 2, t: 'Дорожки и благоустройство', slug: 'blagoustroystvo' },
  { k: 'deck', n: 3, t: 'Терраса', slug: 'terrasnaya-doska-dpk' },
  { k: 'canopy', n: 4, t: 'Козырёк над входом', slug: 'kozyrek-iz-polikarbonata' },
  { k: 'drain', n: 5, t: 'Дренаж', slug: 'drenazh' },
]

const SLUG_BY_KEY: Record<string, string> = Object.fromEntries(ITEMS.map(l => [l.k, l.slug]))
const SLATS_X = [60, 72, 84, 96, 108, 120, 132, 144]

function layerStyle(i: number): React.CSSProperties {
  return { ['--i' as string]: i } as React.CSSProperties
}

export function PlotPie({ groups }: { groups: Record<string, GroupSummary> }) {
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
        viewBox="40 70 520 230"
        role="img"
        aria-label="Схема участка: забор, дорожки, терраса, козырёк над входом и дренаж. Список справа ведёт в разделы каталога."
      >
        <defs>
          <pattern id="ppie-gravel" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.4" fill="#0C1114" opacity=".35" />
            <circle cx="8" cy="7" r="1.2" fill="#0C1114" opacity=".3" />
          </pattern>
        </defs>

        {/* грунт и дом (не кликабельны) */}
        <rect x="40" y="210" width="520" height="90" fill="#4A4339" />
        <rect className="pie-stroke" x="440" y="100" width="100" height="110" fill="#8D8A82" />
        <rect x="470" y="140" width="36" height="70" fill="#1B2329" />

        {/* 5 дренаж */}
        <g {...layerProps('drain', 0)}>
          <rect className="pie-stroke" x="70" y="225" width="440" height="40" fill="#8D8A82" />
          <rect x="70" y="225" width="440" height="40" fill="url(#ppie-gravel)" />
          <rect className="pie-stroke" x="90" y="238" width="400" height="14" rx="7" fill="#C9D0CD" />
          <g className="pie-badge"><line className="pie-leader" x1="290" y1="265" x2="290" y2="272" /><circle cx="290" cy="284" r="12" /><text x="290" y="284">5</text></g>
        </g>
        {/* 2 дорожка */}
        <g {...layerProps('paving', 1)}>
          <rect className="pie-stroke" x="160" y="202" width="136" height="8" fill="#B7BDB9" />
          <path d="M184 202v8M208 202v8M232 202v8M256 202v8M280 202v8" stroke="#0C1114" strokeWidth="1" opacity=".4" />
          <g className="pie-badge"><line className="pie-leader" x1="228" y1="190" x2="228" y2="202" /><circle cx="228" cy="178" r="12" /><text x="228" y="178">2</text></g>
        </g>
        {/* 3 терраса */}
        <g {...layerProps('deck', 3)}>
          <rect className="pie-stroke" x="310" y="190" width="8" height="20" fill="var(--wood)" />
          <rect className="pie-stroke" x="430" y="190" width="8" height="20" fill="var(--wood)" />
          <rect className="pie-stroke" x="300" y="184" width="140" height="6" fill="var(--wood)" />
          <rect className="pie-stroke" x="300" y="174" width="140" height="10" fill="var(--wood)" />
          <path d="M330 174v10M360 174v10M390 174v10M420 174v10" stroke="#0C1114" strokeWidth="1" opacity=".4" />
          <g className="pie-badge"><line className="pie-leader" x1="370" y1="162" x2="370" y2="174" /><circle cx="370" cy="150" r="12" /><text x="370" y="150">3</text></g>
        </g>
        {/* 4 козырёк */}
        <g {...layerProps('canopy', 4)}>
          <rect className="pie-stroke" x="452" y="126" width="72" height="6" fill="#C7D6DD" />
          <path d="M456 132l-6 10M520 132l6 10" stroke="var(--steel)" strokeWidth="2" />
          <g className="pie-badge"><line className="pie-leader" x1="488" y1="114" x2="488" y2="126" /><circle cx="488" cy="102" r="12" /><text x="488" y="102">4</text></g>
        </g>
        {/* 1 забор */}
        <g {...layerProps('fence', 5)}>
          {SLATS_X.map(x => <rect key={x} className="pie-stroke" x={x} y="130" width="10" height="80" fill="var(--wood)" />)}
          <rect className="pie-stroke" x="56" y="146" width="100" height="6" fill="var(--steel)" />
          <rect className="pie-stroke" x="56" y="188" width="100" height="6" fill="var(--steel)" />
          <g className="pie-badge"><line className="pie-leader" x1="106" y1="118" x2="106" y2="130" /><circle cx="106" cy="106" r="12" /><text x="106" y="106">1</text></g>
        </g>
      </svg>

      <div className="pie-legend">
        <p className="pie-h">Что есть на участке</p>
        <ol>
          {ITEMS.filter(l => groups[l.slug]).map(l => (
            <li key={l.k}>
              <Link href={`/catalog/group/${l.slug}`} {...linkProps(l.k)}>
                <span className="n">{l.n}</span>
                <span className="t">{l.t}</span>
                <span className="go">{groups[l.slug].name} <b>{groups[l.slug].categoriesCount}</b></span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
