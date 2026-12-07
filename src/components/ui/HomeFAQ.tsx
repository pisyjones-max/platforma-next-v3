'use client'
import { useState } from 'react'
import { HOME_FAQS } from '@/lib/faq'

export function HomeFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div style={{ marginTop: 72 }}>
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ margin: '0 0 10px', fontFamily: 'var(--fh)', fontSize: 'clamp(26px, 3.2vw, 38px)', lineHeight: 1.1, letterSpacing: '-.02em', fontWeight: 800 }}>
          Частые вопросы
        </h2>
        <p style={{ margin: 0, fontSize: 16, color: 'var(--muted)' }}>
          Отвечаем на главные вопросы о кровельных материалах
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {HOME_FAQS.map((faq, i) => {
          const isOpen = open === i
          return (
            <div
              key={i}
              style={{
                borderTop: '1px solid var(--border)',
                borderBottom: i === HOME_FAQS.length - 1 ? '1px solid var(--border)' : undefined,
                overflow: 'hidden',
              }}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: 12,
                  padding: '20px 0', background: 'none', border: 'none',
                  cursor: 'pointer', textAlign: 'left',
                }}
              >
                <span style={{
                  fontSize: 18, fontWeight: 600, color: 'var(--text)', lineHeight: 1.3, flex: 1,
                }}>
                  {faq.q}
                </span>
                <span style={{
                  fontSize: 26, fontWeight: 400, color: '#B83A0B',
                  transition: 'transform .25s',
                  transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                  flexShrink: 0, lineHeight: 1,
                }}>+</span>
              </button>

              <div style={{
                maxHeight: isOpen ? 400 : 0,
                overflow: 'hidden',
                transition: 'max-height .3s cubic-bezier(0.4,0,0.2,1)',
              }}>
                <div style={{
                  padding: '0 40px 22px 0',
                  fontSize: 16,
                  lineHeight: 1.55,
                  color: 'var(--muted)',
                  maxWidth: '62ch',
                }}>
                  {faq.a}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{
        marginTop: 28,
        padding: '18px 22px',
        background: '#E1E5E1',
        borderLeft: '4px solid #E8531D',
        borderRadius: '0 8px 8px 0',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        flexWrap: 'wrap',
      }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>Не нашли ответ?</div>
          <div style={{ fontSize: 14, color: 'var(--muted)' }}>
            Наш специалист ответит на любой вопрос по материалам и монтажу — бесплатно.
          </div>
        </div>
        <a
          href="https://t.me/platforma_roof"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: '0 24px',
            minHeight: 48,
            display: 'inline-flex',
            alignItems: 'center',
            background: '#E8531D',
            borderRadius: 6,
            color: '#12171A',
            fontWeight: 600,
            fontSize: 16,
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          Написать
        </a>
      </div>
    </div>
  )
}
