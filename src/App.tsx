import { useEffect, useState } from 'react'
import { fetchCharacters, type Character } from './api/characters.ts'
import { CharacterCard } from './components/CharacterCard.tsx'

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; characters: Character[] }

export default function App() {
  const [state, setState] = useState<State>({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters(controller.signal)
      .then((characters) => setState({ status: 'success', characters }))
      .catch((error: unknown) => {
        // An aborted request means the component unmounted, not that it failed.
        if (controller.signal.aborted) return
        console.error(error)
        setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold text-gray-900">Rick and Morty Characters</h1>

        {state.status === 'loading' && (
          <div
            role="status"
            className="mt-16 flex flex-col items-center gap-4 text-gray-600"
          >
            <span
              aria-hidden="true"
              className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-600"
            />
            Loading characters…
          </div>
        )}

        {state.status === 'error' && (
          <p
            role="alert"
            className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800"
          >
            Failed to load characters. Check your connection and reload the page.
          </p>
        )}

        {state.status === 'success' && (
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {state.characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
