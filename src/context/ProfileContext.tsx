import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { profileService, ServiceError } from '../services/index.ts'
import { emptyProfile, type SkinProfile } from '../types/domain.ts'

type Status = 'loading' | 'ready' | 'error'

type ProfileContextValue = {
  profile: SkinProfile
  status: Status
  error: string | null
  save: (profile: SkinProfile) => Promise<void>
  reset: () => Promise<void>
}

const ProfileContext = createContext<ProfileContextValue | null>(null)

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<SkinProfile>(emptyProfile)
  const [status, setStatus] = useState<Status>('loading')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    profileService
      .load()
      .then((saved) => {
        if (!active) return
        setProfile(saved ?? emptyProfile)
        setStatus('ready')
      })
      .catch((reason: unknown) => {
        if (!active) return
        setError(reason instanceof ServiceError ? reason.message : 'The skin profile could not be loaded.')
        setStatus('error')
      })
    return () => {
      active = false
    }
  }, [])

  const value = useMemo<ProfileContextValue>(
    () => ({
      profile,
      status,
      error,
      async save(next) {
        const saved = await profileService.save(next)
        setProfile(saved)
        setStatus('ready')
        setError(null)
      },
      async reset() {
        await profileService.clear()
        setProfile(emptyProfile)
        setStatus('ready')
        setError(null)
      },
    }),
    [profile, status, error],
  )

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

export function useProfile() {
  const value = useContext(ProfileContext)
  if (!value) throw new Error('useProfile must be used within ProfileProvider')
  return value
}
