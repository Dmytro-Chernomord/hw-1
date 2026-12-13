export type Character = {
  id: number
  name: string
  status: 'Alive' | 'Dead' | 'unknown'
  species: string
  image: string
}

const CHARACTERS_URL = 'https://rickandmortyapi.com/api/character'

export async function fetchCharacters(signal: AbortSignal): Promise<Character[]> {
  const response = await fetch(CHARACTERS_URL, { signal })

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
