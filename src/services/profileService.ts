import { emptyProfile } from '../types/domain.ts'
import type { SkinProfile } from '../types/domain.ts'
import type { ProfileService } from './contracts.ts'
import { readJson, removeKey, writeJson } from './storage.ts'

const KEY = 'skinova.profile.v1'

function isProfile(value: unknown): value is SkinProfile {
  if (!value || typeof value !== 'object') return false
  const profile = value as SkinProfile
  return Array.isArray(profile.concerns) && Array.isArray(profile.preferences) && typeof profile.currentProducts === 'string'
}

export const mockProfileService: ProfileService = {
  async load() {
    return readJson(KEY, isProfile)
  },
  async save(profile) {
    const next: SkinProfile = { ...emptyProfile, ...profile, updatedAt: new Date().toISOString() }
    writeJson(KEY, next)
    return next
  },
  async clear() {
    removeKey(KEY)
  },
}
