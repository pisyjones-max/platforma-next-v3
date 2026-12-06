'use client'
import { useState, useEffect } from 'react'

interface Promo {
  id: string
  brand: string
  brandName: string
  title: string
  desc: string
  discount?: string
  url: string
  color: string
  emoji: string
  validUntil?: string
}

export function PromosBanner() {
  const [promos, setPromos] = useState<Promo[]>([])
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    fetch('/api/promos')
      .then(r => r.json())
      .then(d => {
        if (d.promos?.length) {
          setPromos(d.promos)
          setTimeout(() => setVisible(true), 3000) // показать через 3 сек
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!promos.length || dismissed) return
    const iv = setInterval(() => {
      setIdx(i => (i + 1) % promos.length)
    }, 8000)
    return () => clearInterval(iv)
  }, [promos.length, dismissed])

  if (!promos.length || dismissed || !visible) return null

  const p = promos[idx]

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 80,
        left: 20,
        zIndex: 490,
        width: 320,
        borderRadius: 10,
        overflow: 'hidden',
        boxShadow: '0 8px 24px rgba(0,0,0,.3)',
        border: '1px solid rgba(255,255,255,.1)',
        animation: 'slideInLeft .5s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <style>{`
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>

      {/* Brand header bar */}
      <div style={{
        background: '#2A353D',
        padding: '8px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ color: '#DDE5E9', fontWeight: 600, fontSize: 13, letterSpacing: 0.5, textTransform: 'uppercase' }}>
          Акция от {p.brandName}
        </span>
        <button
          type="button"
          aria-label="Закрыть"
          onClick={() => setDismissed(true)}
          style={{
            background: 'rgba(255,255,255,.2)',
            border: 'none',
            color: '#fff',
            width: 22,
            height: 22,
            borderRadius: '50%',
            fontSize: 12,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >×</button>
      </div>

      {/* Body */}
      <div style={{
        background: '#1B2329',
        padding: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
          <div>
            <div style={{
              fontFamily: 'var(--fh,sans-serif)',
              fontWeight: 800,
              fontSize: 15,
              color: '#fff',
              letterSpacing: '-.01em',
              marginBottom: 4,
            }}>{p.title}</div>
            {p.discount && (
              <span style={{
                display: 'inline-block',
                background: '#E8531D',
                color: '#12171A',
                fontSize: 12,
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 20,
                marginBottom: 6,
              }}>{p.discount}</span>
            )}
            <div style={{ fontSize: 13, color: '#C9D5DA', lineHeight: 1.5 }}>
              {p.desc}
            </div>
          </div>
        </div>

        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'block',
            textAlign: 'center',
            padding: '10px',
            background: '#E8531D',
            color: '#12171A',
            borderRadius: 8,
            fontWeight: 700,
            fontSize: 14,
            textDecoration: 'none',
          }}
        >
          Узнать подробнее →
        </a>

        {/* Dots */}
        {promos.length > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 5, marginTop: 10 }}>
            {promos.map((_, i) => (
              <div
                key={i}
                onClick={() => setIdx(i)}
                style={{
                  width: i === idx ? 18 : 6,
                  height: 6,
                  borderRadius: 3,
                  background: i === idx ? '#E8531D' : 'rgba(255,255,255,.25)',
                  transition: 'all .3s',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
