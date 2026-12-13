import type { Character } from '../api/characters.ts'

const STATUS_DOT_COLORS: Record<Character['status'], string> = {
  Alive: 'bg-green-500',
  Dead: 'bg-red-500',
  unknown: 'bg-gray-400',
}

export function CharacterStatus({ status }: { status: Character['status'] }) {
  return (
    <span className="flex items-center gap-1.5">
      <span aria-hidden="true" className={`size-2 rounded-full ${STATUS_DOT_COLORS[status]}`} />
      {status}
    </span>
  )
}
