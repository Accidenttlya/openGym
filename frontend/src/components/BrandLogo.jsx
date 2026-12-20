// AXIS Plus emblem, traced from the approved master mark.
// The white A is built from two tapered blades, a continuous centre line and a
// shallow crossing arc. The orange plus is a fixed brand colour, not a theme accent.
export function BrandMark({ height = 24, color = '#f4f4f4', className, style }) {
  return (
    <svg className={className} viewBox="0 0 176 182" width={height} height={height}
      aria-hidden="true" focusable="false" style={{ flex: 'none', overflow: 'visible', ...style }}>
      <g fill={color}>
        <polygon points="33,138 82,36 82,76 57,138" />
        <polygon points="94,36 143,138 119,138 94,76" />
      </g>
      <path d="M88 20 V162" fill="none" stroke={color} strokeWidth="2.7" />
      <path d="M28 88 Q88 147 149 88" fill="none" stroke={color} strokeWidth="2.8" />
      <path d="M127 55 V36 M117.5 45.5 H136.5" fill="none" stroke="#ff5a1f" strokeWidth="4.4" strokeLinecap="square" />
    </svg>
  )
}

export default function BrandLogo({ size = 34, as: Tag = 'span', className = '', style }) {
  return (
    <Tag className={('brand-lockup ' + className).trim()} dir="ltr" style={{ fontSize: size, ...style }}>
      <BrandMark height={1.28} className="brand-lockup-mark" />
      <span className="brand-lockup-word">AXIS</span><span className="brand-lockup-plus">+</span>
    </Tag>
  )
}
