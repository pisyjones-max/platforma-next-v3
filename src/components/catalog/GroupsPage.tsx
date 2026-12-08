'use client'
import Link from 'next/link'
import { PHONE_NUMBER, PHONE_CALLS_ENABLED } from '@/lib/constants'
import { groupByTask } from '@/lib/taskGroups'
import { HomeCalculator } from '@/components/ui/HomeCalculator'
import { HomeFAQ } from '@/components/ui/HomeFAQ'
import { PriceMatchBanner } from '@/components/pricematch/PriceMatchBanner'
import { SiteOrderBonusBanner } from '@/components/loyalty/SiteOrderBonusBanner'
import { BrandsMarquee } from '@/components/catalog/BrandsMarquee'
import { RoofPie } from '@/components/catalog/RoofPie'
import { FacadePie } from '@/components/catalog/FacadePie'
import { PlotPie } from '@/components/catalog/PlotPie'

type GroupSummary = { name: string; categoriesCount: number }
type TopBrand = { slug: string; name: string; logoUrl: string }

export function GroupsPage({
  groups,
  totalProducts,
  topBrands,
}: {
  groups: Record<string, GroupSummary>
  totalProducts: number
  topBrands: TopBrand[]
}) {
  const columns = groupByTask(Object.entries(groups))

  return (
    <div className="hm">
      {/* Первый экран: кровельный пирог как навигация по каталогу */}
      <div className="hm-hero">
        <div className="hm-wrap">
          <div className="hm-hero-top">
            <div>
              <div className="hm-eyebrow">Кровля · Фасады · Изоляция</div>
              <h1 className="hm-h1">
                Строительные материалы<br />
                <span style={{ color: '#E8531D' }}>с доставкой по МО</span>
              </h1>
            </div>
            <div>
              <p className="hm-lead">
                {totalProducts} товаров в наличии · Цены ниже конкурентов · Доставка от 1 дня
              </p>
              <div className="hm-cta">
                <Link href="/catalog" className="btn btn-primary">
                  Смотреть каталог →
                </Link>
                {PHONE_CALLS_ENABLED && (
                  <a href={`tel:${PHONE_NUMBER}`} className="btn btn-ghost">
                    {PHONE_NUMBER}
                  </a>
                )}
              </div>
            </div>
          </div>
          <RoofPie groups={groups} />
          <FacadePie groups={groups} />
          <PlotPie groups={groups} />
        </div>
      </div>

      {/* Факты */}
      <div className="hm-facts">
        <div className="hm-wrap">
          {[
            { val: String(totalProducts), label: 'товаров' },
            { val: '1', label: 'день доставка' },
            { val: '4.9', label: 'Средняя оценка' },
            { val: '2 000+', label: 'Заказов выполнено' },
            { val: '120+', label: 'Брендов в каталоге' },
            { val: '5 лет', label: 'На рынке МО' },
          ].map(f => (
            <span key={f.label}><b className="num">{f.val}</b> {f.label}</span>
          ))}
        </div>
      </div>

      {/* Каталог по задачам */}
      <section className="hm-sec">
        <div className="hm-wrap">
          <h2 className="hm-title">Категории товаров</h2>
          <div className="hm-index">
            {columns.map(col => (
              <div key={col.title}>
                <div className="hm-col-title">{col.title}</div>
                <ul>
                  {col.items.map(([slug, g]) => (
                    <li key={slug}>
                      <Link href={`/catalog/group/${slug}`}>
                        <span className="nm">{g.name}</span>
                        <span className="cnt">{g.categoriesCount} категорий</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <div className="hm-wrap">
        <ul className="hm-perks">
          {[
            { title: 'Быстрая доставка', sub: 'На объект или в пункт выдачи Яндекс Маркета' },
            { title: 'Цены ниже рынка', sub: 'На весь ассортимент сайта' },
            { title: 'Консультация', sub: 'Бесплатно в чате' },
            { title: 'Гарантия', sub: 'Официальная от производителей' },
          ].map(f => (
            <li key={f.title}>
              <div className="hm-perk-title">{f.title}</div>
              <div className="hm-perk-sub">{f.sub}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Бренды */}
      <div className="hm-wrap">
        <BrandsMarquee brands={topBrands} />
      </div>

      {/* Цена и бонус */}
      <div className="hm-wrap hm-deal">
        <div className="deal-grid">
          <PriceMatchBanner />
          <SiteOrderBonusBanner />
        </div>
      </div>

      {/* Калькулятор */}
      <div className="hm-wrap">
        <HomeCalculator />
      </div>

      {/* FAQ */}
      <div className="hm-wrap">
        <HomeFAQ />
      </div>

      {/* Нижний блок */}
      <div className="hm-final">
        <div className="hm-wrap hm-final-grid">
          <div>
            <div className="hm-final-title">Нужна помощь с выбором материала?</div>
            <div className="hm-final-sub">
              Специалист подберёт оптимальное решение под ваш проект и бюджет
            </div>
          </div>
          <div className="hm-cta" style={{ marginTop: 0 }}>
            {PHONE_CALLS_ENABLED && (
              <a href={`tel:${PHONE_NUMBER}`} className="btn btn-primary">
                Позвонить
              </a>
            )}
            <a href="https://t.me/platforma_mo" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Написать в Telegram
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
