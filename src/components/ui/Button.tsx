import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light'

const variants: Record<Variant, string> = {
  primary:
    'bg-sage-deep text-ivory shadow-[0_16px_30px_-18px_rgb(49_66_56/0.9)] hover:-translate-y-0.5 hover:bg-[#3c5144]',
  secondary:
    'border border-sage-deep/15 bg-white/70 text-ink hover:-translate-y-0.5 hover:border-sage/40 hover:bg-white',
  ghost: 'text-sage-deep hover:bg-sage-50',
  light: 'bg-ivory text-ink hover:-translate-y-0.5 hover:bg-white',
}

type Props = {
  children: ReactNode
  to?: string
  variant?: Variant
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}

export function Button({ children, to, variant = 'primary', className = '', type = 'button', disabled, onClick }: Props) {
  const classNames = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-wide transition duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={classNames} onClick={onClick}>
        {children}
      </Link>
    )
  }
  return (
    <button type={type} className={classNames} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
