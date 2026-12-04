import { concerns, getConcern } from '../data/concerns.ts'
import { ingredients, getIngredient } from '../data/ingredients.ts'
import type { ConcernService, IngredientService } from './contracts.ts'

export const mockIngredientService: IngredientService = {
  async list() {
    return ingredients
  },
  async get(slug) {
    return getIngredient(slug) ?? null
  },
  async spotlight() {
    return ingredients
      .filter((item) => item.spotlightOrder)
      .sort((a, b) => (a.spotlightOrder ?? 0) - (b.spotlightOrder ?? 0))
  },
}

export const mockConcernService: ConcernService = {
  async list() {
    return concerns
  },
  async get(slug) {
    return getConcern(slug) ?? null
  },
}
