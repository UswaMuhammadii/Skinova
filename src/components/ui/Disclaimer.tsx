export function Disclaimer({ className = '' }: { className?: string }) {
  return (
    <p className={`rounded-3xl border border-sage-deep/10 bg-white/55 px-5 py-4 text-sm leading-relaxed text-muted ${className}`}>
      <span className="font-semibold text-ink-soft">Educational prototype. </span>
      Skinova shares general skincare information for learning. It does not diagnose, treat, or prescribe. Persistent, painful, or changing skin should be discussed with a licensed clinician.
    </p>
  )
}
