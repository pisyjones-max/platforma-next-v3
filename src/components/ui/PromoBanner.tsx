'use client'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { useUI } from '@/context/UIContext'
import { useCard } from '@/context/CardContext'

const BANNERS = [
  {
    id: 'loyalty',
    title: 'Карта лояльности',
    text: '15 000 баллов на карту + кэшбэк с каждой покупки',
    cta: 'Получить карту →',
    action: 'loyalty' as const,
    badge: 'ВЫГОДА',
  },
  {
    id: 'discount',
    title: 'Быстрая доставка',
    text: 'На объект или в пункт выдачи заказов Яндекс Маркета.',
    cta: 'Условия доставки →',
    action: 'delivery' as const,
    badge: '',
  },
  {
    id: 'consult',
    title: 'Бесплатный выезд замерщика',
    text: 'Специалист рассчитает кровлю и подберёт материал. Выезд 0 ₽.',
    cta: 'Вызвать замерщика →',
    action: 'consult' as const,
    badge: 'БЕСПЛАТНО',
  },
]

// Этапы: off-screen-left → slide-right (едет к правому краю) → open (у правого края) → slide-out-right → hidden
type Phase = 'offLeft' | 'slideRight' | 'open' | 'slideOutRight' | 'hidden'

// Карточка товара: /catalog/<категория>/<товар> (группы и бренды лежат в /catalog/group/* и /catalog/brand/*)
function isProductPath(pathname: string): boolean {
  const seg = pathname.split('/').filter(Boolean)
  return seg.length === 3 && seg[0] === 'catalog' && seg[1] !== 'group' && seg[1] !== 'brand'
}

const FIRST_DELAY = 1000
const SHOW_DURATION = 12_000
const INTERVAL = 50_000

export function PromoBanner() {
  const { openLoyalty, openConsult } = useUI()
  const { hasCard } = useCard()
  const pathname = usePathname()
  const onProduct = isProductPath(pathname)
  // На карточке товара окно само не открывается (закрывает «В корзину»): остаётся вкладка, окно открывается по клику
  const [openFor, setOpenFor] = useState<string | null>(null)
  const manualOpen = openFor === pathname
  const banners = hasCard ? BANNERS.filter(b => b.id !== 'loyalty') : BANNERS
  const [bannerIdx, setBannerIdx] = useState(0)
  const [phase, setPhase] = useState<Phase>('hidden')
  const [dismissed, setDismissed] = useState(false)
  const [isMobile, setIsMobile] = useState(true)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  const after = (ms: number, fn: () => void) => {
    const t = setTimeout(fn, ms)
    timers.current.push(t)
    return t
  }

  useEffect(() => {
    try {
      const t = parseInt(localStorage.getItem('plt_promo_off') || '0')
      if (t && Date.now() - t < 7 * 24 * 3600 * 1000) setDismissed(true)
    } catch {}
  }, [])

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    if (isMobile || dismissed || onProduct) return

    const runCycle = () => {
      clearTimers()
      // 1. Появляемся мгновенно слева за экраном
      setPhase('offLeft')
      // 2. Через 50мс запускаем анимацию едем вправо к правому краю
      after(50, () => setPhase('slideRight'))
      // 3. После завершения анимации (650мс) — стоим открытыми
      after(700, () => setPhase('open'))
      // 4. Через SHOW_DURATION уезжаем вправо за экран
      after(700 + SHOW_DURATION, () => {
        setPhase('slideOutRight')
        after(700, () => setPhase('hidden'))
      })
    }

    const first = setTimeout(() => {
      runCycle()
      const iv = setInterval(() => {
        setBannerIdx(i => (i + 1) % banners.length)
        runCycle()
      }, INTERVAL)
      timers.current.push(iv as unknown as ReturnType<typeof setTimeout>)
    }, FIRST_DELAY)

    return () => { clearTimeout(first); clearTimers() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile, dismissed, onProduct])

  if (isMobile || dismissed || banners.length === 0) return null

  const banner = banners[bannerIdx]

  const dismiss = () => {
    if (onProduct) { setOpenFor(null); return }
    clearTimers()
    setPhase('slideOutRight')
    try { localStorage.setItem('plt_promo_off', String(Date.now())) } catch {}
    after(700, () => setDismissed(true))
  }

  const handleCta = () => {
    if (onProduct) setOpenFor(null)
    clearTimers()
    setPhase('slideOutRight')
    after(350, () => {
      if (banner.action === 'loyalty') openLoyalty()
      else if (banner.action === 'consult') openConsult()
      else window.location.href = '/delivery'
    })
    after(700, () => setPhase('hidden'))
  }

  const toggleOpen = () => {
    if (onProduct) { setOpenFor(cur => (cur === pathname ? null : pathname)); return }
    if (phase === 'open') {
      clearTimers()
      setPhase('slideOutRight')
      after(700, () => setPhase('hidden'))
    } else if (phase === 'hidden') {
      setPhase('offLeft')
      after(50, () => setPhase('slideRight'))
      after(700, () => setPhase('open'))
    }
  }

  // translateX: offLeft = -120vw (за левым краем), slideRight → 0 (у правого края), open = 0, slideOutRight = +120vw
  const tx =
    onProduct ? (manualOpen ? '0' : '350px')
    : phase === 'offLeft' ? '-120vw'
    : phase === 'hidden' ? '120vw'
    : phase === 'slideOutRight' ? '120vw'
    : '0'

  const animated = onProduct || (phase !== 'offLeft' && phase !== 'hidden')

  return (
    <div
      style={{
        position: 'fixed',
        right: 0,
        bottom: 90,
        zIndex: 500,
        width: 350,
        transform: `translateX(${tx})`,
        transition: animated ? 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
        filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.5))',
      }}
    >
      {/* Вкладка «Акции» — торчит слева от окна */}
      <button
        type="button"
        onClick={toggleOpen}
        aria-label="Акции"
        aria-expanded={onProduct ? manualOpen : phase === 'open'}
        style={{
          position: 'absolute',
          left: -44,
          top: '50%',
          transform: 'translateY(-50%)',
          background: '#1B2329',
          borderRadius: '8px 0 0 8px',
          width: 44,
          height: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          border: '1px solid rgba(255,255,255,.1)',
          borderRight: 'none',
          padding: 0,
          color: '#fff',
          font: 'inherit',
        }}
      >
        <span style={{
          fontSize: 14, color: '#fff', fontWeight: 600,
          writingMode: 'vertical-rl',
        }}>Акции</span>
      </button>

      {/* Тело */}
      <div style={{
        background: '#1B2329',
        borderRadius: '10px 0 0 10px',
        color: '#fff',
        position: 'relative',
        border: '1px solid rgba(255,255,255,.1)',
        borderRight: 'none',
        overflow: 'hidden',
      }}>
        {/* Верхняя акцентная полоса */}
        <div style={{ height: 4, background: '#E8531D' }} />

        <div style={{ padding: '18px 20px 20px 20px' }}>
          {/* Бейдж + закрыть */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            {banner.badge ? (
              <span style={{
                background: '#E8531D', color: '#12171A',
                fontSize: 11, fontWeight: 800, letterSpacing: 1.2,
                padding: '3px 10px', borderRadius: 20, textTransform: 'uppercase',
              }}>{banner.badge}</span>
            ) : <span />}
            <button type="button" aria-label="Закрыть" onClick={e => { e.stopPropagation(); dismiss() }} style={{
              background: 'rgba(255,255,255,.12)', border: 'none', color: 'rgba(255,255,255,.7)',
              width: 26, height: 26, borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, cursor: 'pointer',
            }}>×</button>
          </div>

          {/* Текст */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontFamily: 'var(--fh,sans-serif)', fontWeight: 800, fontSize: 18, lineHeight: 1.25, letterSpacing: '-.01em', marginBottom: 6 }}>
              {banner.title}
            </div>
            <div style={{ fontSize: 14.5, color: '#C9D5DA', lineHeight: 1.55 }}>
              {banner.text}
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleCta}
            style={{
              width: '100%', padding: '14px 0',
              background: '#E8531D',
              border: 'none', borderRadius: 8,
              color: '#12171A', fontWeight: 800, fontSize: 14.5,
              cursor: 'pointer', transition: 'filter .15s',
              letterSpacing: 0.2,
            }}
            onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.08)' }}
            onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)' }}
          >
            {banner.cta}
          </button>

          {/* Точки */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 12 }}>
            {banners.map((_, i) => (
              <div key={i} onClick={() => setBannerIdx(i)} style={{
                width: i === bannerIdx ? 20 : 6, height: 6, borderRadius: 3,
                background: i === bannerIdx ? '#E8531D' : 'rgba(255,255,255,.2)',
                transition: 'all .3s', cursor: 'pointer',
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
