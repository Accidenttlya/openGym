// AXIS Plus identity. The mark is a custom A: open legs, a continuous centre spine,
// a split lower arc, and a theme-coloured plus. The plus follows the user's accent.
const MARK = (
  <>
    <path d="M13 88 42 15 Q50 -2 58 15 L87 88" />
    <path d="M50 5 V96" />
    <path d="M8 73 Q25 66 42 71" />
    <path d="M58 71 Q75 66 92 73" />
  </>
)

export function BrandMark({ height = 24, color = '#fff', className, style }) {
  return (
    <svg className={className} viewBox="0 0 100 100" width={height} height={height}
      fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false" style={{ flex: 'none', overflow: 'visible', ...style }}>
      {MARK}
      <path d="M82 10 V30 M72 20 H92" stroke="var(--acc, #a3e635)" strokeWidth="6" />
    </svg>
  )
}

export default function BrandLogo({ size = 34, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <BrandMark height={1.12} className="brand-lockup-mark" />
      <span className="brand-lockup-word">AXIS</span><span className="brand-lockup-plus">+</span>
    </Tag>
  )
}
