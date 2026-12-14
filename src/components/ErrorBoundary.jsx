import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(err) {
    console.error(err)
  }
  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <main className="grid min-h-screen place-items-center bg-cream px-6 text-center text-forest">
        <div>
          <p className="text-6xl" aria-hidden="true">🌱</p>
          <h1 className="mt-4 font-serif text-4xl">Something wilted.</h1>
          <p className="mt-3 text-forest/70">Please refresh the page. If it keeps happening, message us on WhatsApp.</p>
          <button onClick={() => window.location.reload()} className="btn btn-primary mt-6">Refresh</button>
        </div>
      </main>
    )
  }
}
