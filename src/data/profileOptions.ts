import type { BudgetId, ConcernId, PreferenceId, SkinType } from '../types/domain.ts'

export const skinTypeOptions: { id: SkinType; label: string; description: string }[] = [
  { id: 'dry', label: 'Dry', description: 'Often feels tight, rough, or flaky.' },
  { id: 'oily', label: 'Oily', description: 'Often looks shiny, especially by midday.' },
  { id: 'combination', label: 'Combination', description: 'Oilier in some places and drier in others.' },
  { id: 'normal', label: 'Normal', description: 'Generally comfortable through the day.' },
  { id: 'sensitive', label: 'Sensitive', description: 'Easily stingy, flushed, or uncomfortable.' },
  { id: 'unsure', label: 'Not Sure', description: 'You are still noticing how your skin behaves.' },
]

export const concernOptions: { id: ConcernId; label: string }[] = [
  { id: 'acne', label: 'Acne' },
  { id: 'dryness', label: 'Dryness' },
  { id: 'pigmentation', label: 'Pigmentation' },
  { id: 'uneven-tone', label: 'Uneven Tone' },
  { id: 'blackheads', label: 'Blackheads' },
  { id: 'sensitivity', label: 'Sensitivity' },
  { id: 'dullness', label: 'Dullness' },
]

export const budgetOptions: { id: BudgetId; label: string; description: string }[] = [
  { id: 'mindful', label: 'Mindful', description: 'Fewer steps and simpler formulas.' },
  { id: 'balanced', label: 'Balanced', description: 'Everyday products without a luxury focus.' },
  { id: 'elevated', label: 'Elevated', description: 'Room for specialty serums and richer textures.' },
  { id: 'open', label: 'Flexible', description: 'Budget is not the main filter right now.' },
]

export const preferenceOptions: { id: PreferenceId; label: string }[] = [
  { id: 'fragrance-free', label: 'Fragrance-free' },
  { id: 'minimal-routine', label: 'Minimal routine' },
  { id: 'vegan', label: 'Vegan formulas' },
  { id: 'lightweight', label: 'Lightweight textures' },
  { id: 'rich-textures', label: 'Richer creams' },
  { id: 'mineral-spf', label: 'Mineral sunscreen' },
]

export const concernToGuide: Partial<Record<ConcernId, string>> = {
  acne: 'acne',
  dryness: 'dry-skin',
  pigmentation: 'hyperpigmentation',
  'uneven-tone': 'uneven-skin-tone',
  blackheads: 'clogged-pores',
  sensitivity: 'sensitive-skin',
  dullness: 'uneven-skin-tone',
}

export const skinTypeToGuide: Partial<Record<SkinType, string>> = {
  dry: 'dry-skin',
  oily: 'oily-skin',
  combination: 'combination-skin',
  sensitive: 'sensitive-skin',
}
