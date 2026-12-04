export type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive' | 'unsure'

export type ConcernId =
  | 'acne'
  | 'dryness'
  | 'pigmentation'
  | 'uneven-tone'
  | 'blackheads'
  | 'sensitivity'
  | 'dullness'

export type BudgetId = 'mindful' | 'balanced' | 'elevated' | 'open'

export type PreferenceId =
  | 'fragrance-free'
  | 'minimal-routine'
  | 'vegan'
  | 'lightweight'
  | 'rich-textures'
  | 'mineral-spf'

export interface SkinProfile {
  skinType: SkinType | null
  concerns: ConcernId[]
  currentProducts: string
  budget: BudgetId | null
  preferences: PreferenceId[]
  updatedAt: string | null
}

export type IngredientCategory =
  | 'humectant'
  | 'exfoliant'
  | 'brightening'
  | 'barrier'
  | 'antioxidant'
  | 'soothing'
  | 'retinoid'
  | 'treatment'
  | 'spf'

export interface Ingredient {
  slug: string
  name: string
  aka: string
  monogram: string
  category: IngredientCategory
  summary: string
  description: string
  commonlyDiscussedFor: string[]
  cautions: string[]
  routineNotes: string[]
  pairsOftenWith: string[]
  wash: string
  spotlightOrder?: number
}

export interface SkinConcern {
  slug: string
  name: string
  summary: string
  overview: string
  everydayNotes: string[]
  ingredientSlugs: string[]
  whenToSeekCare: string
}

export type CompatibilityTone = 'paired' | 'care' | 'separate'

export interface CompatibilityNote {
  a: string
  b: string
  tone: CompatibilityTone
  title: string
  body: string
}

export type ProductCategory = 'cleanser' | 'serum' | 'treatment' | 'moisturizer' | 'sunscreen'

export interface CatalogProduct {
  id: string
  name: string
  category: ProductCategory
  summary: string
  forSkin: SkinType[]
  concerns: ConcernId[]
  keyIngredients: string[]
  rangeLabel: string
  texture: string
  caution?: string
}

export type RoutinePeriod = 'morning' | 'evening'
export type RoutineLabel = 'empty' | 'sample' | 'custom'

export interface RoutineStep {
  id: string
  period: RoutinePeriod
  category: ProductCategory
  title: string
  detail: string
  productId?: string
}

export interface RoutineDraft {
  steps: RoutineStep[]
  label: RoutineLabel
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: string
  source: 'visitor' | 'prototype' | 'welcome'
}

export const emptyProfile: SkinProfile = {
  skinType: null,
  concerns: [],
  currentProducts: '',
  budget: null,
  preferences: [],
  updatedAt: null,
}

export const emptyRoutine: RoutineDraft = {
  steps: [],
  label: 'empty',
}
