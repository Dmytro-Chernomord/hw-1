import type { Character } from '../api/characters.ts'
import { CharacterStatus } from './CharacterStatus.tsx'

type Props = {
  character: Character
  onSelect: (character: Character) => void
}

export function CharacterCard({ character, onSelect }: Props) {
  const { name, status, species, image } = character

  return (
    <li className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm outline-offset-2 outline-blue-500 hover:border-gray-400 has-focus-visible:outline-2 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-600">
      <img
        loading="lazy"
        src={image}
        alt={name}
        width={300}
        height={300}
        className="aspect-square w-full bg-gray-100 object-cover dark:bg-gray-800"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {/* The ::after layer makes the whole card clickable. */}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onSelect(character)}
            className="cursor-pointer text-left outline-none after:absolute after:inset-0"
          >
            {name}
          </button>
        </h2>
        <dl className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex gap-1">
            <dt className="text-gray-500 dark:text-gray-400">Status:</dt>
            <dd>
              <CharacterStatus status={status} />
            </dd>
          </div>
          <div className="flex gap-1">
            <dt className="text-gray-500 dark:text-gray-400">Species:</dt>
            <dd>{species}</dd>
          </div>
        </dl>
      </div>
    </li>
  )
}
