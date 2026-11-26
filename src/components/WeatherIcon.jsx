export default function WeatherIcon({ name, size = 64 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    fill: 'none',
    'aria-hidden': true,
  }

  switch (name) {
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="12" fill="#fbbf24" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4
            const x1 = 32 + Math.cos(a) * 18
            const y1 = 32 + Math.sin(a) * 18
            const x2 = 32 + Math.cos(a) * 23
            const y2 = 32 + Math.sin(a) * 23
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#fbbf24"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )
          })}
        </svg>
      )
    case 'sun-cloud':
      return (
        <svg {...common}>
          <circle cx="24" cy="22" r="9" fill="#fbbf24" />
          <path
            d="M20 14l1.5 3 3 .5-2.2 2 .5 3-2.8-1.5-2.8 1.5.5-3-2.2-2 3-.5z"
            fill="#fde68a"
          />
          <path
            d="M30 40a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#94a3b8"
          />
        </svg>
      )
    case 'cloud-sun':
      return (
        <svg {...common}>
          <circle cx="44" cy="18" r="8" fill="#fbbf24" />
          <path
            d="M18 42a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#cbd5e1"
          />
        </svg>
      )
    case 'cloud':
      return (
        <svg {...common}>
          <path
            d="M18 44a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#94a3b8"
          />
        </svg>
      )
    case 'fog':
      return (
        <svg {...common}>
          <path
            d="M18 30a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#94a3b8"
          />
          <line x1="16" y1="46" x2="48" y2="46" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <line x1="20" y1="52" x2="44" y2="52" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    case 'drizzle':
    case 'rain':
      return (
        <svg {...common}>
          <path
            d="M16 30a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#94a3b8"
          />
          {[24, 32, 40].map((x) => (
            <line
              key={x}
              x1={x}
              y1="44"
              x2={x - 3}
              y2="54"
              stroke="#60a5fa"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </svg>
      )
    case 'sleet':
      return (
        <svg {...common}>
          <path
            d="M16 28a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#94a3b8"
          />
          {[24, 32, 40].map((x) => (
            <circle key={x} cx={x} cy="48" r="2.5" fill="#93c5fd" />
          ))}
        </svg>
      )
    case 'snow':
      return (
        <svg {...common}>
          <path
            d="M16 28a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#94a3b8"
          />
          {[22, 32, 42].map((x) => (
            <g key={x} stroke="#e0f2fe" strokeWidth="2" strokeLinecap="round">
              <line x1={x} y1="42" x2={x} y2="52" />
              <line x1={x - 4} y1="45" x2={x + 4} y2="49" />
              <line x1={x - 4} y1="49" x2={x + 4} y2="45" />
            </g>
          ))}
        </svg>
      )
    case 'storm':
      return (
        <svg {...common}>
          <path
            d="M16 26a10 10 0 1 1 8-16 8 8 0 0 0-8 16z"
            fill="#64748b"
          />
          <path d="M34 38l-8 12h6l-4 12 12-16h-7l5-8z" fill="#facc15" />
        </svg>
      )
    default:
      return null
  }
}
