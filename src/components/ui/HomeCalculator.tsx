'use client'
import { useState } from 'react'
import Link from 'next/link'
import { RoofCalculator } from '@/components/calculator/RoofCalculator'
import { InsulationCalculator } from '@/components/calculator/InsulationCalculator'
import { SidingCalculator } from '@/components/calculator/SidingCalculator'
import { GutterCalculator } from '@/components/calculator/GutterCalculator'

type Mode = 'roofing' | 'insulation' | 'siding' | 'gutter'

const MODES: { id: Mode; label: string }[] = [
  { id: 'roofing',    label: 'Кровля' },
  { id: 'insulation', label: 'Утеплитель' },
  { id: 'siding',     label: 'Сайдинг' },
  { id: 'gutter',     label: 'Водостоки' },
]

const SEARCH_LINKS: Record<Mode, string> = {
  roofing:    '/catalog/group/krovlya',
  insulation: '/catalog/group/izolyatsiya',
  siding:     '/catalog/group/sayding',
  gutter:     '/catalog/group/vodostoki',
}

// HomeCalculator — тизер на главной. Использует те же детальные калькуляторы
// (списки стен/скатов + BOM), что и карточки товара, просто без product
// (кнопка «в корзину» внутри них сама скрывается, если product не передан) —
// вместо неё здесь CTA-ссылка в нужный раздел каталога.
export function HomeCalculator() {
  const [mode, setMode] = useState<Mode>('roofing')

  return (
    <div id="home-calculator" style={{
      background: '#E1E5E1',
      borderRadius: 10,
      border: '1px solid #C5CDC9',
      overflow: 'hidden',
      marginTop: 48,
    }}>
      {/* Заголовок */}
      <div style={{
        padding: '28px 28px 0',
        color: 'var(--ink)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--fh)', fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.1, fontWeight: 800, letterSpacing: '-.02em' }}>
            Калькулятор материалов
          </h2>
        </div>
        <p style={{ margin: 0, fontSize: 15, color: 'var(--muted)' }}>
          Точный расчёт по вашему дому — стены, скаты, углы, проёмы
        </p>
      </div>

      <div style={{ padding: '20px 28px 28px' }}>
        {/* Выбор типа */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {MODES.map(m => (
            <button key={m.id} onClick={() => setMode(m.id)} aria-pressed={mode === m.id}
              className={`hm-chip${mode === m.id ? ' is-active' : ''}`}>
              {m.label}
            </button>
          ))}
        </div>

        {mode === 'roofing' && <RoofCalculator />}
        {mode === 'insulation' && <InsulationCalculator />}
        {mode === 'siding' && <SidingCalculator />}
        {mode === 'gutter' && <GutterCalculator />}

        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Link
            href={SEARCH_LINKS[mode]}
            style={{
              display: 'inline-block',
              padding: '14px 24px',
              background: '#E8531D',
              borderRadius: 6,
              color: '#12171A',
              fontWeight: 600,
              fontSize: 16,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Подобрать материал →
          </Link>
        </div>

        <p style={{ fontSize: 12.5, color: 'var(--muted)', margin: '10px 0 0', lineHeight: 1.5 }}>
          Точный расчёт с учётом типа материала и раскладки — бесплатно у нашего специалиста.{' '}
          <a href="https://t.me/platforma_roof" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--ink)', textDecoration: 'underline', textUnderlineOffset: 3, fontWeight: 500 }}>
            Напишите нам
          </a>
        </p>
      </div>
    </div>
  )
}
