import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="grid min-h-svh place-items-center bg-ivory px-6">
        <div className="max-w-md text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-sage uppercase">Skinova</p>
          <h1 className="mt-3 font-serif text-4xl text-ink">This screen needs a moment.</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Something in the prototype interface failed to render. Your saved notes are still in this browser.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full bg-sage-deep px-5 py-3 text-sm font-semibold text-ivory"
            onClick={() => this.setState({ error: null })}
          >
            Try again
          </button>
        </div>
      </div>
    )
  }
}
