import { GAME_TITLE } from '../core/config/gameConfig.js'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <section className="text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-400">
          RPG 3D
        </p>
        <h1 className="text-4xl font-semibold sm:text-6xl">{GAME_TITLE}</h1>
      </section>
    </main>
  )
}

export default App
