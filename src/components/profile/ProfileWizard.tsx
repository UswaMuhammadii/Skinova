import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { summarizeProfile } from '../../domain/profileSummary.ts'
import { budgetOptions, concernOptions, concernToGuide, preferenceOptions, skinTypeOptions, skinTypeToGuide } from '../../data/profileOptions.ts'
import { useProfile } from '../../context/ProfileContext.tsx'
import { ServiceError } from '../../services/index.ts'
import type { BudgetId, ConcernId, PreferenceId, SkinProfile, SkinType } from '../../types/domain.ts'
import { Button } from '../ui/Button.tsx'
import { Disclaimer } from '../ui/Disclaimer.tsx'

const steps = ['Skin type', 'Concerns', 'Products', 'Budget', 'Preferences', 'Summary']

export function ProfileWizard() {
  const { profile, status, save, reset } = useProfile()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<SkinProfile>(profile)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    if (status === 'ready' && !hydrated) {
      setDraft(profile)
      setHydrated(true)
      if (profile.skinType) setStep(5)
    }
  }, [status, profile, hydrated])

  function toggleConcern(id: ConcernId) {
    setDraft((current) => ({
      ...current,
      concerns: current.concerns.includes(id) ? current.concerns.filter((item) => item !== id) : [...current.concerns, id],
    }))
  }

  function togglePreference(id: PreferenceId) {
    setDraft((current) => ({
      ...current,
      preferences: current.preferences.includes(id)
        ? current.preferences.filter((item) => item !== id)
        : [...current.preferences, id],
    }))
  }

  async function finish() {
    if (!draft.skinType) {
      setError('Choose a skin type to complete the sample profile.')
      setStep(0)
      return
    }
    setSaving(true)
    setError(null)
    try {
      await save(draft)
      setStep(5)
    } catch (reason: unknown) {
      setError(reason instanceof ServiceError ? reason.message : 'The profile could not be saved in this browser.')
    } finally {
      setSaving(false)
    }
  }

  const summary = summarizeProfile(draft)
  const progress = ((step + 1) / steps.length) * 100

  if (status === 'loading' || !hydrated) {
    return <div className="h-80 animate-pulse rounded-[32px] bg-white/60" />
  }

  return (
    <div className="rounded-[32px] border border-sage-deep/10 bg-white/70 p-5 shadow-[0_30px_60px_-40px_rgb(49_66_56/0.8)] sm:p-8">
      <div className="flex items-center justify-between gap-4 text-sm text-muted">
        <p>
          Step {step + 1} of {steps.length}
          <span className="text-ink-soft"> · {steps[step]}</span>
        </p>
        <p>{Math.round(progress)}%</p>
      </div>
      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-sage-100"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={step + 1}
        aria-label="Questionnaire progress"
      >
        <div className="h-full rounded-full bg-sage transition-all" style={{ width: `${progress}%` }} />
      </div>

      <div className="mt-8">
        {step === 0 ? (
          <fieldset>
            <legend className="font-serif text-3xl text-ink">How does your skin usually feel?</legend>
            <p className="mt-2 text-sm text-muted">Pick the closest description. This is a preference, not a diagnosis.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {skinTypeOptions.map((option) => (
                <label
                  key={option.id}
                  className={`cursor-pointer rounded-[24px] border p-4 transition ${
                    draft.skinType === option.id ? 'border-sage bg-sage-50' : 'border-sage-deep/10 bg-ivory/60 hover:border-sage/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="skinType"
                    className="sr-only"
                    value={option.id}
                    checked={draft.skinType === option.id}
                    onChange={() => setDraft((current) => ({ ...current, skinType: option.id as SkinType }))}
                  />
                  <span className="block font-semibold text-ink">{option.label}</span>
                  <span className="mt-1 block text-sm text-muted">{option.description}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {step === 1 ? (
          <fieldset>
            <legend className="font-serif text-3xl text-ink">What would you like to understand?</legend>
            <p className="mt-2 text-sm text-muted">Choose any that apply. You can change these later.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {concernOptions.map((option) => {
                const selected = draft.concerns.includes(option.id)
                return (
                  <label
                    key={option.id}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
                      selected ? 'border-sage-deep bg-sage-deep text-ivory' : 'border-sage-deep/15 bg-white text-ink-soft'
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={selected}
                      onChange={() => toggleConcern(option.id)}
                    />
                    {option.label}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {step === 2 ? (
          <div>
            <label htmlFor="current-products" className="font-serif text-3xl text-ink">
              What are you using now?
            </label>
            <p className="mt-2 text-sm text-muted">A short list is enough. Product names stay on this device.</p>
            <textarea
              id="current-products"
              value={draft.currentProducts}
              onChange={(event) => setDraft((current) => ({ ...current, currentProducts: event.target.value }))}
              rows={5}
              placeholder="Gentle cleanser, moisturizer, SPF 30"
              className="mt-6 w-full rounded-[24px] border border-sage-deep/15 bg-ivory/70 px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-sage/30"
            />
          </div>
        ) : null}

        {step === 3 ? (
          <fieldset>
            <legend className="font-serif text-3xl text-ink">How should the sample catalog lean?</legend>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {budgetOptions.map((option) => (
                <label
                  key={option.id}
                  className={`cursor-pointer rounded-[24px] border p-4 ${
                    draft.budget === option.id ? 'border-sage bg-sage-50' : 'border-sage-deep/10 bg-ivory/60'
                  }`}
                >
                  <input
                    type="radio"
                    name="budget"
                    className="sr-only"
                    checked={draft.budget === option.id}
                    onChange={() => setDraft((current) => ({ ...current, budget: option.id as BudgetId }))}
                  />
                  <span className="block font-semibold">{option.label}</span>
                  <span className="mt-1 block text-sm text-muted">{option.description}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {step === 4 ? (
          <fieldset>
            <legend className="font-serif text-3xl text-ink">Any product preferences?</legend>
            <div className="mt-6 flex flex-wrap gap-2">
              {preferenceOptions.map((option) => {
                const selected = draft.preferences.includes(option.id)
                return (
                  <label
                    key={option.id}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-sm ${
                      selected ? 'border-lavender-deep bg-lilac text-ink' : 'border-sage-deep/15 bg-white text-ink-soft'
                    }`}
                  >
                    <input type="checkbox" className="sr-only" checked={selected} onChange={() => togglePreference(option.id)} />
                    {option.label}
                  </label>
                )
              })}
            </div>
          </fieldset>
        ) : null}

        {step === 5 ? (
          <div>
            <h2 className="font-serif text-3xl text-ink">Sample skin profile</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{summary.lead}</p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                ['Skin type', summary.skin],
                ['Budget lean', summary.budget],
                ['Concerns', summary.concerns.join(', ') || 'None selected'],
                ['Preferences', summary.preferences.join(', ') || 'None selected'],
              ].map(([term, detail]) => (
                <div key={term} className="rounded-[22px] bg-ivory px-4 py-4">
                  <dt className="text-xs tracking-[0.16em] text-sage uppercase">{term}</dt>
                  <dd className="mt-2 text-sm text-ink">{detail}</dd>
                </div>
              ))}
            </dl>
            {draft.currentProducts ? (
              <p className="mt-4 rounded-[22px] bg-lilac/70 px-4 py-4 text-sm text-ink-soft">
                <span className="font-semibold text-ink">Current products. </span>
                {draft.currentProducts}
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              {draft.skinType && skinTypeToGuide[draft.skinType] ? (
                <Link className="rounded-full bg-sage-50 px-3 py-1 text-sage-deep" to={`/concerns/${skinTypeToGuide[draft.skinType]}`}>
                  Read the {summary.skin.toLowerCase()} guide
                </Link>
              ) : null}
              {draft.concerns.map((id) =>
                concernToGuide[id] ? (
                  <Link key={id} className="rounded-full bg-lilac px-3 py-1 text-ink-soft" to={`/concerns/${concernToGuide[id]}`}>
                    {concernOptions.find((option) => option.id === id)?.label}
                  </Link>
                ) : null,
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/routine">Build a routine</Button>
              <Button
                variant="secondary"
                onClick={() => {
                  void reset().then(() => {
                    setDraft({ ...profile, skinType: null, concerns: [], currentProducts: '', budget: null, preferences: [], updatedAt: null })
                    setStep(0)
                  })
                }}
              >
                Start over
              </Button>
            </div>
          </div>
        ) : null}
      </div>

      {error ? <p className="mt-4 text-sm text-sand-deep">{error}</p> : null}

      {step < 5 ? (
        <div className="mt-8 flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
            Back
          </Button>
          {step === 4 ? (
            <Button onClick={() => void finish()} disabled={saving}>
              {saving ? 'Saving…' : 'See sample profile'}
            </Button>
          ) : (
            <Button
              onClick={() => {
                if (step === 0 && !draft.skinType) {
                  setError('Choose a skin type to continue.')
                  return
                }
                setError(null)
                setStep((current) => current + 1)
              }}
            >
              Continue
            </Button>
          )}
        </div>
      ) : (
        <div className="mt-6">
          <Button variant="ghost" onClick={() => setStep(0)}>
            Edit answers
          </Button>
        </div>
      )}
      <Disclaimer className="mt-8" />
    </div>
  )
}
