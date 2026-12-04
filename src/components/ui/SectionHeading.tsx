export function SectionHeading({
  eyebrow,
  title,
  text,
  align = 'left',
}: {
  eyebrow: string
  title: string
  text?: string
  align?: 'left' | 'center'
}) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="text-[0.72rem] font-semibold tracking-[0.22em] text-sage uppercase">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-[1.05] text-ink sm:text-5xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{text}</p> : null}
    </div>
  )
}
