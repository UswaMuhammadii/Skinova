import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { routineService, ServiceError } from '../services/index.ts'
import { emptyRoutine, type RoutineDraft, type RoutineStep } from '../types/domain.ts'

type Status = 'loading' | 'ready' | 'error'

type RoutineContextValue = {
  draft: RoutineDraft
  status: Status
  error: string | null
  addStep: (step: Omit<RoutineStep, 'id'>) => void
  removeStep: (id: string) => void
  moveStep: (id: string, direction: -1 | 1) => void
  shiftPeriod: (id: string) => void
  replaceAll: (draft: RoutineDraft) => void
  clear: () => void
}

const RoutineContext = createContext<RoutineContextValue | null>(null)

export function RoutineProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<RoutineDraft>(emptyRoutine)
  const [status, setStatus] = useState<Status>('loading')
  const [error, setError] = useState<string | null>(null)
  const hydrated = useRef(false)

  useEffect(() => {
    let active = true
    routineService
      .load()
      .then((saved) => {
        if (!active) return
        setDraft(saved ?? emptyRoutine)
        setStatus('ready')
      })
      .catch((reason: unknown) => {
        if (!active) return
        setError(reason instanceof ServiceError ? reason.message : 'The routine could not be loaded.')
        setStatus('error')
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (status !== 'ready') return
    if (!hydrated.current) {
      hydrated.current = true
      return
    }
    routineService.save(draft).catch((reason: unknown) => {
      setError(reason instanceof ServiceError ? reason.message : 'The routine could not be saved.')
    })
  }, [draft, status])

  const value = useMemo<RoutineContextValue>(
    () => ({
      draft,
      status,
      error,
      addStep(step) {
        setDraft((current) => ({
          label: 'custom',
          steps: [...current.steps, { ...step, id: crypto.randomUUID() }],
        }))
      },
      removeStep(id) {
        setDraft((current) => {
          const steps = current.steps.filter((item) => item.id !== id)
          return { label: steps.length === 0 ? 'empty' : 'custom', steps }
        })
      },
      moveStep(id, direction) {
        setDraft((current) => {
          const index = current.steps.findIndex((item) => item.id === id)
          const target = index + direction
          if (index < 0 || target < 0 || target >= current.steps.length) return current
          const moving = current.steps[index]
          const neighbor = current.steps[target]
          if (!moving || !neighbor || moving.period !== neighbor.period) return current
          const steps = [...current.steps]
          steps[index] = neighbor
          steps[target] = moving
          return { label: 'custom', steps }
        })
      },
      shiftPeriod(id) {
        setDraft((current) => ({
          label: 'custom',
          steps: current.steps.map((item) =>
            item.id === id ? { ...item, period: item.period === 'morning' ? 'evening' : 'morning' } : item,
          ),
        }))
      },
      replaceAll(next) {
        setDraft(next)
      },
      clear() {
        setDraft(emptyRoutine)
      },
    }),
    [draft, status, error],
  )

  return <RoutineContext.Provider value={value}>{children}</RoutineContext.Provider>
}

export function useRoutine() {
  const value = useContext(RoutineContext)
  if (!value) throw new Error('useRoutine must be used within RoutineProvider')
  return value
}
