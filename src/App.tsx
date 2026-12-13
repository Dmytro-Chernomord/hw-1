import { useEffect, useState } from 'react'
import { fetchCharacters, type Character } from './api/characters.ts'
import { CharacterCard } from './components/CharacterCard.tsx'
import { CharacterModal } from './components/CharacterModal.tsx'
import { ThemeToggle } from './components/ThemeToggle.tsx'

const SEARCH_DELAY_MS = 400

type State =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; characters: Character[] }

export default function App() {
  const [state, setState] = useState<State>({ status: 'loading' })
  const [query, setQuery] = useState('')
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null)
  const name = query.trim()

  useEffect(() => {
    const controller = new AbortController()

    const timer = setTimeout(
      () => {
        setState({ status: 'loading' })
        fetchCharacters(controller.signal, name)
          .then((characters) => {
            if (controller.signal.aborted) return
            setState({ status: 'success', characters })
          })
          .catch((error: unknown) => {
            // An aborted request means the search changed or the component
            // unmounted, not that it failed.
            if (controller.signal.aborted) return
            console.error(error)
            setState({ status: 'error' })
          })
      },
      name ? SEARCH_DELAY_MS : 0,
    )

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [name])

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Rick and Morty Characters
          </h1>
          <ThemeToggle />
        </div>

        <label className="mt-6 block max-w-md text-sm font-medium text-gray-700 dark:text-gray-300">
          Search by name
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-500 bg-white px-3 py-2 text-base font-normal text-gray-900 dark:bg-gray-900 dark:text-gray-100"
          />
        </label>

        {state.status === 'loading' && (
          <div
            role="status"
            className="mt-16 flex flex-col items-center gap-4 text-gray-600 dark:text-gray-300"
          >
            <span
              aria-hidden="true"
              className="size-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-600 dark:border-gray-700 dark:border-t-gray-300"
            />
            Loading characters…
          </div>
        )}

        {state.status === 'error' && (
          <p
            role="alert"
            className="mt-8 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
          >
            Failed to load characters. Check your connection and reload the page.
          </p>
        )}

        {state.status === 'success' && state.characters.length === 0 && (
          <p role="status" className="mt-16 text-center text-gray-600 dark:text-gray-300">
            No characters found
          </p>
        )}

        {state.status === 'success' && state.characters.length > 0 && (
          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {state.characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onSelect={setSelectedCharacter}
              />
            ))}
          </ul>
        )}
      </main>

      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  )
}
