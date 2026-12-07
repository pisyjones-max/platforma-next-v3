// Небольшие SVG-иконки вместо эмодзи. Цвет берётся из currentColor.
type P = { size?: number; className?: string; style?: React.CSSProperties }

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
})

// Статус «успешно» (заявка отправлена)
export function CheckIcon({ size = 32, className, style }: P) {
  return (
    <svg {...base(size)} className={className} style={{ color: 'var(--success)', ...style }}>
      <circle cx="12" cy="12" r="10" />
      <path d="m7.5 12.5 3 3 6-6.5" />
    </svg>
  )
}

// Небольшой квадратный маркер акцентного цвета (замена декоративным эмодзи)
export function Mark({ size = 10, className, style }: P) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{ display: 'inline-block', width: size, height: size, background: 'var(--accent)', borderRadius: 2, flexShrink: 0, ...style }}
    />
  )
}

// Заглушка вместо фото товара
export function BoxIcon({ size = 40, className, style }: P) {
  return (
    <svg {...base(size)} strokeWidth={1.5} className={className} style={style}>
      <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5m0 9v-9m9-4.5-9 4.5" />
    </svg>
  )
}
