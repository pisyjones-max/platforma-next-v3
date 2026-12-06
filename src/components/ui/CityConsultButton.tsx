'use client'
import { useUI } from '@/context/UIContext'

export function CityConsultButton({ city }: { city: string }) {
  const { openConsult } = useUI()
  return (
    <button
      onClick={openConsult}
      style={{
        background: 'var(--accent)',
        color: '#12171A',
        border: 'none',
        borderRadius: 12,
        padding: '14px 28px',
        fontSize: 15.5,
        fontWeight: 700,
        cursor: 'pointer',
        fontFamily: 'var(--fh)',
      }}
    >
      Заказать доставку в {city}
    </button>
  )
}
