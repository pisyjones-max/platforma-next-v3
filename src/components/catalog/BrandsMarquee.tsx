import Link from 'next/link'

type Brand = { slug: string; name: string; logoUrl: string }

export function BrandsMarquee({ brands }: { brands: Brand[] }) {
  if (brands.length === 0) return null

  // Новый дизайн: статичная сетка плашек-кнопок (рамка темнеет при наведении и фокусе),
  // без бегущей строки и без дубля списка.
  return (
    <div className="brands">
      <h2 className="hm-title">Бренды, которым доверяют</h2>
      <div className="brand-row">
        {brands.map(b => (
            <Link
              key={b.slug}
              href={`/catalog/brand/${b.slug}`}
              aria-label={b.name}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.logoUrl} alt={b.name} loading="lazy" />
            </Link>
        ))}
      </div>
    </div>
  )
}
