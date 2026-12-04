import { budgetOptions, concernOptions, preferenceOptions, skinTypeOptions } from '../data/profileOptions.ts'
import type { SkinProfile } from '../types/domain.ts'

const label = <T extends string>(options: { id: T; label: string }[], id: T | null) =>
  options.find((option) => option.id === id)?.label ?? 'Not selected'

export function summarizeProfile(profile: SkinProfile) {
  const skin = label(skinTypeOptions, profile.skinType)
  const concerns = profile.concerns.map((id) => label(concernOptions, id))
  const preferences = profile.preferences.map((id) => label(preferenceOptions, id))
  const concernText = concerns.length > 0 ? concerns.join(', ').toLowerCase() : 'no specific concerns yet'

  let lead = `Your sample profile describes ${skin.toLowerCase()} skin, with ${concernText}.`
  if (profile.skinType === 'dry') {
    lead += ' Educational routines for this pattern usually start with a gentle cleanser, a hydrating serum, a cushioning moisturizer, and morning sunscreen.'
  } else if (profile.skinType === 'oily') {
    lead += ' Sample routines often stay lightweight: gel cleanser, a simple serum, gel-cream, and sunscreen, with exfoliation only a few nights a week.'
  } else if (profile.skinType === 'combination') {
    lead += ' A single simple routine, with a richer cream only where the skin feels tight, is a common educational approach.'
  } else if (profile.skinType === 'sensitive') {
    lead += ' Fewer products, fragrance-free formulas when you can find them, and one change at a time are the cautious pattern.'
  } else if (profile.skinType === 'unsure') {
    lead += ' The guides for dry, oily, combination, and sensitive skin can help you compare what you notice from day to day.'
  } else if (profile.skinType === 'normal') {
    lead += ' Maintenance is the theme: cleanse, moisturize, protect, and add a treatment only for something you want to understand better.'
  } else {
    lead += ' Choose a skin type to shape the sample summary more closely.'
  }

  return {
    skin,
    concerns,
    budget: label(budgetOptions, profile.budget),
    preferences,
    lead,
  }
}
