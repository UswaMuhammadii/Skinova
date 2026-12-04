const particles = [
  { top: '12%', left: '18%', delay: '0s' },
  { top: '22%', left: '78%', delay: '0.8s' },
  { top: '68%', left: '12%', delay: '1.4s' },
  { top: '74%', left: '82%', delay: '0.4s' },
  { top: '40%', left: '8%', delay: '1.8s' },
  { top: '48%', left: '90%', delay: '1.1s' },
]

export function HeroScene() {
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[540px]" aria-hidden="true">
      <div className="absolute inset-8 rounded-full bg-[radial-gradient(circle_at_40%_35%,rgb(255_255_255/0.9),rgb(197_214_201/0.45)_42%,rgb(183_164_201/0.28)_70%,transparent_78%)] blur-2xl" />
      {particles.map((particle) => (
        <span
          key={`${particle.top}-${particle.left}`}
          className="particle absolute h-1.5 w-1.5 rounded-full bg-sage"
          style={{ top: particle.top, left: particle.left, animationDelay: particle.delay }}
        />
      ))}

      <div className="orbit absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/50">
        <span className="absolute top-6 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-lavender shadow-[0_0_0_6px_rgb(183_164_201/0.25)]" />
        <span className="absolute bottom-8 left-8 h-2.5 w-2.5 rounded-full bg-sage-300" />
      </div>

      <div className="float-slow absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-[54%] rounded-full border border-white/80 bg-white/35 shadow-[inset_0_18px_40px_rgb(255_255_255/0.75),0_30px_70px_-20px_rgb(49_66_56/0.35)] backdrop-blur-md">
        <div className="absolute top-8 left-10 h-12 w-20 rounded-full bg-white/80 blur-md" />
        <div className="absolute right-10 bottom-12 h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.95),rgb(159_190_168/0.85)_45%,rgb(95_125_104/0.7))]" />
        <svg viewBox="0 0 80 110" className="absolute bottom-8 left-8 h-24 w-16">
          <path d="M28 18h24a10 10 0 0 1 10 10v58a16 16 0 0 1-16 16H34a16 16 0 0 1-16-16V28a10 10 0 0 1 10-10Z" fill="rgb(255 255 255 / 0.45)" stroke="rgb(49 66 56 / 0.25)" />
          <path d="M30 16h20v8H30z" fill="#314238" opacity="0.8" />
          <path d="M20 62h40v28a14 14 0 0 1-14 14H34a14 14 0 0 1-14-14V62Z" fill="#7C9A84" opacity="0.85" />
        </svg>
      </div>

      <div className="float-slower absolute top-10 right-6 h-24 w-24 rounded-full border border-white/70 bg-[radial-gradient(circle_at_30%_30%,white,rgb(183_164_201/0.75))] shadow-[0_16px_40px_-18px_rgb(125_107_144/0.8)]" />
      <div className="float-slow absolute bottom-16 left-2 h-16 w-16 rounded-full border border-white/80 bg-white/40 backdrop-blur-sm" style={{ animationDelay: '1s' }} />

      <svg viewBox="0 0 160 220" className="absolute top-8 left-0 h-44 w-32 text-sage">
        <path d="M78 200C70 140 40 120 18 92c28 4 48 18 62 48" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M80 150c-30-8-48-32-52-58 34 2 52 22 58 50" fill="#9BB5A3" opacity="0.85" />
        <path d="M86 168c26-18 58-22 78-8-18 20-44 28-74 22" fill="#C7B6D8" opacity="0.9" />
        <path d="M84 112c22-6 40-28 42-52-28 8-40 28-40 52Z" fill="#5F7D68" opacity="0.8" />
      </svg>

      <div className="glass float-slower absolute right-0 bottom-8 w-52 rounded-[24px] border border-white/70 bg-white/65 p-4 shadow-[0_20px_40px_-24px_rgb(49_66_56/0.7)] backdrop-blur-md" style={{ animationDelay: '0.6s' }}>
        <p className="text-[0.65rem] font-semibold tracking-[0.18em] text-sage uppercase">Sample note</p>
        <p className="mt-2 font-serif text-xl text-ink">Barrier comfort</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">Niacinamide, ceramides, and a morning sunscreen.</p>
      </div>
    </div>
  )
}
