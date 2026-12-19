interface WheatEarProps {
  className?: string
}

/** A single ear of wheat in outline, for decoration. */
const WheatEar = ({ className = '' }: WheatEarProps) => (
  <svg viewBox='0 0 24 64' fill='none' aria-hidden='true' className={className}>
    <g stroke='currentColor' strokeWidth='1.4' strokeLinecap='round' strokeLinejoin='round'>
      <path d='M12 62V8' />
      {[14, 22, 30, 38].map(y => (
        <g key={y}>
          <path d={`M12 ${y + 6}C7 ${y + 5} 4.500 ${y + 1} 4.500 ${y - 3}C9 ${y - 2} 11.500 ${y + 1} 12 ${y + 6}Z`} />
          <path d={`M12 ${y + 6}C17 ${y + 5} 19.500 ${y + 1} 19.500 ${y - 3}C15 ${y - 2} 12.500 ${y + 1} 12 ${y + 6}Z`} />
        </g>
      ))}
      <path d='M12 14C10 10 10.500 5 12 2 13.500 5 14 10 12 14Z' />
    </g>
  </svg>
)

export default WheatEar
