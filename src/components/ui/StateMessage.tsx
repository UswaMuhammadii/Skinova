import type { ReactNode } from 'react'
import { Button } from './Button.tsx'

export function StateMessage({
  title,
  text,
  action,
  onAction,
}: {
  title: string
  text: string
  action?: string
  onAction?: () => void
}) {
  return (
    <div className="rounded-[28px] border border-dashed border-sage/30 bg-white/50 px-6 py-14 text-center">
      <h2 className="font-serif text-3xl text-ink">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">{text}</p>
      {action && onAction ? (
        <div className="mt-6">
          <Button variant="secondary" onClick={onAction}>
            {action}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="h-48 animate-pulse rounded-[28px] bg-white/70" />
      ))}
    </div>
  )
}

export function PageIntro({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string
  title: string
  text: string
  children?: ReactNode
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-sage uppercase">{eyebrow}</p>
      <h1 className="mt-3 font-serif text-4xl leading-[1.05] text-ink sm:text-6xl">{title}</h1>
      <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">{text}</p>
      {children}
    </div>
  )
}
