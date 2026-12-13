export type Character = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  /** Empty for many characters. */
  type: string
  gender: 'Female' | 'Male' | 'Genderless' | 'unknown'
  origin: { name: string }
  location: { name: string }
  /** Episode URLs. */
  episode: string[]
  image: string
}

const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters(signal: AbortSignal, name = ''): Promise<Character[]> {
  const url = name ? `${CHARACTERS_URL}?${new URLSearchParams({ name })}` : CHARACTERS_URL
  const response = await fetch(url, { signal })

  // The API answers 404 when no character matches the name filter.
  if (name && response.status === 404) return []

  // fetch resolves on HTTP errors such as 404, so check the status explicitly.
  if (!response.ok) {
    throw new Error(`Characters request failed with status ${response.status}`)
  }

  const data: { results?: Character[] } = await response.json()

  if (!Array.isArray(data.results)) {
    throw new Error('Characters response has no results array')
  }

  return data.results
}
