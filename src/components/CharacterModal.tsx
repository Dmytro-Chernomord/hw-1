import { useEffect, useId, useRef } from 'react'
import type { Character } from '../api/characters.ts'
import { CharacterStatus } from './CharacterStatus.tsx'

type Props = {
  character: Character
  onClose: () => void
}

export function CharacterModal({ character, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOnBackdrop = useRef(false)
  const titleId = useId()

  // No cleanup: close() would fire onClose during the StrictMode double run.
  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  const details = [
    { label: 'Species', value: character.species },
    { label: 'Type', value: character.type },
    { label: 'Gender', value: character.gender },
    { label: 'Origin', value: knownPlace(character.origin.name) },
    { label: 'Location', value: knownPlace(character.location.name) },
  ].filter(({ value }) => value.trim() !== '')

  return (
    // The content covers the whole dialog, so an event whose target is the
    // dialog itself happened on the backdrop.
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(event) => {
        pressedOnBackdrop.current = event.target === event.currentTarget
      }}
      onPointerUp={(event) => {
        if (event.target !== event.currentTarget) pressedOnBackdrop.current = false
      }}
      onClick={(event) => {
        // A drag across the edge also sends a click to the dialog, so both the
        // press and the release must be on the backdrop. detail > 1 is the
        // second half of the double-click that opened the dialog.
        if (
          pressedOnBackdrop.current &&
          event.target === event.currentTarget &&
          event.detail <= 1
        ) {
          event.currentTarget.close()
        }
      }}
      className="m-auto max-h-none w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-xl bg-white shadow-xl backdrop:bg-black/60 lg:max-w-4xl dark:bg-gray-900"
    >
      {/* Keep this button first: showModal() focuses the first focusable element,
          and the content below becomes focusable when it scrolls. */}
      <button
        type="button"
        onClick={() => dialogRef.current?.close()}
        className="absolute top-3 right-3 cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        Close
      </button>
      <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-xl border border-gray-200 -outline-offset-2 outline-blue-500 focus-visible:outline-2 lg:grid lg:grid-cols-[30rem_1fr] dark:border-gray-700">
        <img
          src={character.image}
          alt={character.name}
          width={300}
          height={300}
          className="aspect-square w-full bg-gray-100 object-cover dark:bg-gray-800"
        />
        <div className="p-6 lg:pt-16">
          <h2
            id={titleId}
            className="text-2xl font-semibold wrap-break-word text-gray-900 dark:text-gray-100"
          >
            {character.name}
          </h2>
          <dl className="mt-4 space-y-2 text-base text-gray-700 dark:text-gray-300">
            <div className="flex gap-1.5">
              <dt className="text-gray-500 dark:text-gray-400">Status:</dt>
              <dd>
                <CharacterStatus status={character.status} />
              </dd>
            </div>
            {details.map(({ label, value }) => (
              <div key={label} className="flex gap-1.5">
                <dt className="text-gray-500 dark:text-gray-400">{label}:</dt>
                <dd className="min-w-0 wrap-break-word">{value}</dd>
              </div>
            ))}
            <div className="flex gap-1.5">
              <dt className="text-gray-500 dark:text-gray-400">Episodes:</dt>
              <dd>{character.episode.length}</dd>
            </div>
          </dl>
        </div>
      </div>
    </dialog>
  )
}

// The API names a missing origin or location "unknown".
function knownPlace(name: string) {
  return name === 'unknown' ? '' : name
}
