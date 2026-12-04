export class ServiceError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ServiceError'
  }
}

export function readJson<T>(key: string, guard: (value: unknown) => value is T): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!guard(parsed)) {
      throw new ServiceError('Saved Skinova data on this device could not be read.')
    }
    return parsed
  } catch (error) {
    if (error instanceof ServiceError) throw error
    throw new ServiceError('Skinova could not open saved data in this browser.')
  }
}

export function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    throw new ServiceError('Skinova could not save data in this browser.')
  }
}

export function removeKey(key: string) {
  try {
    localStorage.removeItem(key)
  } catch {
    throw new ServiceError('Skinova could not clear saved data in this browser.')
  }
}
