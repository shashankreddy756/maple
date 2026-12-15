// Organic wave divider placed between sections. `flip` mirrors it vertically.
export default function LeafDivider({ className = '', flip = false, fill = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-14 w-full sm:h-20 ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <path
        fill={fill}
        d="M0,64 C180,120 360,0 540,40 C720,80 900,120 1080,60 C1260,0 1380,40 1440,64 L1440,120 L0,120 Z"
      />
    </svg>
  )
}

export function LeafShape({ className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <path d="M50 4 C90 24 96 68 50 96 C4 68 10 24 50 4 Z" fill="currentColor" />
      <path d="M50 12 L50 90" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.35" />
    </svg>
  )
}
