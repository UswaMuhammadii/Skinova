import { Link } from 'react-router-dom'

export function Logo({ onClick, tone = 'dark' }: { onClick?: () => void; tone?: 'dark' | 'light' }) {
  const color = tone === 'light' ? 'text-ivory' : 'text-ink'
  return (
    <Link to="/" onClick={onClick} className={`inline-flex items-center gap-2.5 ${color}`}>
      <span className="grid h-9 w-9 place-items-center rounded-2xl bg-sage-deep text-ivory shadow-[0_10px_24px_-16px_rgb(49_66_56/1)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 3.2c2.4 3 5.3 5.8 5.3 9.1a5.3 5.3 0 1 1-10.6 0C6.7 9 9.6 6.2 12 3.2Z"
            fill="currentColor"
          />
          <circle cx="13.6" cy="11.2" r="1.1" fill="#C7B6D8" />
        </svg>
      </span>
      <span className="font-serif text-[1.35rem] leading-none tracking-tight">Skinova</span>
    </Link>
  )
}
