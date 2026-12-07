import Link from 'next/link'
import { getCatalog } from '@/lib/catalog'
import { groupByTask } from '@/lib/taskGroups'
import type { Metadata } from 'next'

// См. комментарий в src/lib/catalog.ts — каталог читается с диска в рантайме,
// эта настройка даёт странице подхватывать изменения ассортимента раз в
// 10 минут без пересборки и рестарта сайта.
export const revalidate = 600

export const metadata: Metadata = {
  title: 'Каталог кровельных и фасадных материалов — PLATFORMA',
  description: 'Каталог строительных материалов: кровля, сайдинг, фасад, водостоки, утеплители. Доставка по Московской области.',
  alternates: { canonical: '/catalog' },
}

export default function CatalogPage() {
  const catalog = getCatalog()
  const groups = Object.entries(catalog.groups)
  const columns = groupByTask(groups)

  return (
    <div id="main" className="pg">
      <nav className="breadcrumb">
        <span className="bc-item bc-cur">Каталог</span>
      </nav>

      <div className="hero">
        <div>
          <h1>Каталог материалов</h1>
          <p>{groups.length} разделов · {catalog.categories.length} категорий · {catalog.meta.total_products} товаров</p>
        </div>
      </div>

      <div className="hm-index index-lg">
        {columns.map(col => (
          <div key={col.title}>
            <div className="hm-col-title">{col.title}</div>
            <ul>
              {col.items.map(([slug, group]) => {
                const catCount = group.categories.length
                const totalProducts = group.categories.reduce((sum, catSlug) => {
                  const cat = catalog.categories.find(c => c.slug === catSlug)
                  return sum + (cat?.products.length ?? 0)
                }, 0)
                return (
                  <li key={slug}>
                    <Link href={`/catalog/group/${slug}`} className="gl">
                      <h2 className="nm">{group.name}</h2>
                      <span className="sub">{catCount} категорий · {totalProducts} товаров</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
