export const POKEMON_TYPES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
] as const

export const SORT_OPTIONS = [
  { value: 'id', label: 'Pokédex Number' },
  { value: 'name', label: 'Name' },
  { value: 'height', label: 'Height' },
  { value: 'weight', label: 'Weight' },
] as const

export const POKEMON_GENERATIONS = [
  { value: '1', label: 'Generation I (1-151)', min: 1, max: 151 },
  { value: '2', label: 'Generation II (152-251)', min: 152, max: 251 },
  { value: '3', label: 'Generation III (252-386)', min: 252, max: 386 },
  { value: '4', label: 'Generation IV (387-493)', min: 387, max: 493 },
  { value: '5', label: 'Generation V (494-649)', min: 494, max: 649 },
  { value: '6', label: 'Generation VI (650-721)', min: 650, max: 721 },
  { value: '7', label: 'Generation VII (722-809)', min: 722, max: 809 },
  { value: '8', label: 'Generation VIII (810-905)', min: 810, max: 905 },
] as const

export type PokemonType = typeof POKEMON_TYPES[number]
export type SortOption = typeof SORT_OPTIONS[number]['value']
export type Generation = typeof POKEMON_GENERATIONS[number]['value']