import { useEffect } from 'react'

export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    const element = document.querySelector('meta[name="description"]')
    element?.setAttribute('content', description)
  }, [title, description])
}
