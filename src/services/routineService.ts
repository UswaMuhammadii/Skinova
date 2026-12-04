import type { ProductCategory, RoutineDraft, RoutineStep, SkinProfile, SkinType } from '../types/domain.ts'
import type { RoutineService } from './contracts.ts'
import { readJson, removeKey, writeJson } from './storage.ts'

const KEY = 'skinova.routine.v1'

function step(
  period: RoutineStep['period'],
  category: ProductCategory,
  title: string,
  detail: string,
  productId?: string,
): RoutineStep {
  return { id: crypto.randomUUID(), period, category, title, detail, productId }
}

function isDraft(value: unknown): value is RoutineDraft {
  if (!value || typeof value !== 'object') return false
  const draft = value as RoutineDraft
  return Array.isArray(draft.steps) && (draft.label === 'empty' || draft.label === 'sample' || draft.label === 'custom')
}

function textureFor(skin: SkinType | null, sensitive: boolean) {
  if (sensitive || skin === 'dry') return 'cream'
  if (skin === 'oily') return 'gel'
  return 'gentle'
}

export const mockRoutineService: RoutineService = {
  async load() {
    return readJson(KEY, isDraft)
  },
  async save(draft) {
    writeJson(KEY, draft)
  },
  async clear() {
    removeKey(KEY)
  },
  buildSample(profile) {
    const skin = profile?.skinType ?? null
    const concerns = new Set(profile?.concerns ?? [])
    const sensitive = skin === 'sensitive' || concerns.has('sensitivity')
    const dry = skin === 'dry' || concerns.has('dryness')
    const oily = skin === 'oily' || (skin === 'combination' && concerns.has('blackheads'))
    const texture = textureFor(skin, sensitive)
    const pigment = concerns.has('pigmentation') || concerns.has('uneven-tone') || concerns.has('dullness')
    const congested = !sensitive && (concerns.has('acne') || concerns.has('blackheads'))

    const cleanser = texture === 'gel'
      ? step('morning', 'cleanser', 'Clearwater Gel Cleanser', 'A light gel sample for a fresh start without stripping.', 'clearwater-cleanser')
      : step('morning', 'cleanser', 'Cloudmilk Cream Cleanser', 'A cushiony sample cleanse for skin that feels tight.', 'cloudmilk-cleanser')

    const morningSerum = pigment && !sensitive
      ? step('morning', 'serum', 'C Bright Morning Serum', 'An educational vitamin C step. Skip it if skin feels stingy.', 'morning-c-serum')
      : oily
        ? step('morning', 'serum', 'B3 Calm Serum', 'A niacinamide sample often explored for tone and oil balance.', 'b3-calm-serum')
        : step('morning', 'serum', 'Dew Drop HA Serum', 'A humectant sample for damp skin, before moisturizer.', 'dew-ha-serum')

    const morningCream = dry || sensitive
      ? step('morning', 'moisturizer', 'Barrier Silk Cream', 'A ceramide sample to keep the routine comfortable.', 'barrier-silk')
      : step('morning', 'moisturizer', 'Airlight Gel Cream', 'A lighter moisturizer sample so the routine does not feel heavy.', 'airlight-gel')

    const sunscreen = step('morning', 'sunscreen', 'Mineral Veil SPF 50', 'The closing morning step in this sample routine.', 'mineral-veil')

    const eveningCleanse: RoutineStep = { ...cleanser, id: crypto.randomUUID(), period: 'evening', detail: 'The same gentle cleanse, repeated in the evening sample.' }

    const steps: RoutineStep[] = [cleanser, morningSerum, morningCream, sunscreen, eveningCleanse]

    if (congested) {
      steps.push(step('evening', 'treatment', 'Smooth BHA Treatment', 'A few nights a week in this sample, not layered with retinoids.', 'smooth-bha'))
    } else if (pigment && !sensitive) {
      steps.push(step('evening', 'treatment', 'Azelaic Even Fluid', 'An evening sample often read about for the look of uneven tone.', 'azelaic-even'))
    } else if (!sensitive && skin !== 'unsure' && skin !== 'dry') {
      steps.push(step('evening', 'treatment', 'Night Retinol Sample', 'Optional and slow. Leave this out if skin is reactive.', 'night-retinol'))
    }

    const eveningCream: RoutineStep = {
      ...morningCream,
      id: crypto.randomUUID(),
      period: 'evening',
      detail: dry
        ? 'Seal the evening with the richer cream sample.'
        : 'A comfortable last step so actives are not left bare.',
    }
    steps.push(eveningCream)

    return { steps, label: 'sample' }
  },
}
