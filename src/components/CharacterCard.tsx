import type { Character } from '../api/characters.ts'

const STATUS_DOT_COLORS: Record<Character['status'], string> = {
  Alive: 'bg-green-500',
  Dead: 'bg-red-500',
  unknown: 'bg-gray-400',
}

export function CharacterCard({ character }: { character: Character }) {
  const { name, status, species, image } = character

  return (
    <li className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <img
        loading="lazy"
        src={image}
        alt={name}
        width={300}
        height={300}
        className="aspect-square w-full bg-gray-100 object-cover dark:bg-gray-800"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{name}</h2>
        <dl className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex gap-1">
            <dt className="text-gray-500 dark:text-gray-400">Status:</dt>
            <dd className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${STATUS_DOT_COLORS[status]}`}
              />
              {status}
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
