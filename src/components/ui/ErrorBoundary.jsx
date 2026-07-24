import { Component } from 'react'

const initialState = { error: null }

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = initialState
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    // ponytail: console only — add a real reporter (Sentry, etc.) when needed
    console.error('ErrorBoundary caught:', error, info)
  }

  render() {
    const { error } = this.state
    if (!error) return this.props.children
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
        <div className="max-w-md rounded-2xl border border-amber-400/20 bg-amber-400/5 p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/10 text-2xl">
            ⚠️
          </div>
          <h1 className="text-xl font-bold text-amber-300">
            Algo salió mal
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            No se pudo cargar esta sección. Recarga la página para intentarlo de nuevo.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
          >
            Recargar
          </button>
        </div>
      </div>
    )
  }
}
