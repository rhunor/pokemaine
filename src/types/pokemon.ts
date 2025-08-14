export interface Pokemon {
  id: number
  name: string
  url?: string
  sprites: {
    front_default: string
    front_shiny?: string
    other: {
      'official-artwork': {
        front_default: string
      }
    }
  }
  types: Array<{
    slot: number
    type: {
      name: string
      url: string
    }
  }>
  stats: Array<{
    base_stat: number
    stat: {
      name: string
    }
  }>
  height: number
  weight: number
  abilities: Array<{
    ability: {
      name: string
    }
    is_hidden: boolean
  }>
  base_experience?: number
  species: {
    name: string
    url: string
  }
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: Array<{
    name: string
    url: string
  }>
}

export interface PokemonType {
  id: number
  name: string
  pokemon: Array<{
    pokemon: {
      name: string
      url: string
    }
  }>
}

export interface SearchFilters {
  search: string
  type: string
  generation: string
  sortBy: 'id' | 'name' | 'height' | 'weight'
  sortOrder: 'asc' | 'desc'
}

export interface PokemonNote {
  id: number
  note: string
  timestamp: number
}
