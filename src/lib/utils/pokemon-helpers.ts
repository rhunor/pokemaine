import type { Pokemon } from '@/types/pokemon'

export function formatPokemonName(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1).replace(/-/g, ' ')
}

export function getPokemonIdFromUrl(url: string): number {
  const match = url.match(/\/(\d+)\/$/)
  return match ? parseInt(match[1], 10) : 0
}

// Updated to use CSS custom properties for Tailwind v4
export function getTypeColorClass(type: string): string {
  const typeClasses: Record<string, string> = {
    normal: 'pokemon-type-normal',
    fire: 'pokemon-type-fire',
    water: 'pokemon-type-water',
    electric: 'pokemon-type-electric',
    grass: 'pokemon-type-grass',
    ice: 'pokemon-type-ice',
    fighting: 'pokemon-type-fighting',
    poison: 'pokemon-type-poison',
    ground: 'pokemon-type-ground',
    flying: 'pokemon-type-flying',
    psychic: 'pokemon-type-psychic',
    bug: 'pokemon-type-bug',
    rock: 'pokemon-type-rock',
    ghost: 'pokemon-type-ghost',
    dragon: 'pokemon-type-dragon',
    dark: 'pokemon-type-dark',
    steel: 'pokemon-type-steel',
    fairy: 'pokemon-type-fairy',
  }
  return typeClasses[type] || 'pokemon-type-normal'
}

// For gradient backgrounds (fallback for older approach)
export function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  }
  return colors[type] || '#68A090'
}

export function sortPokemon(pokemon: Pokemon[], sortBy: string, sortOrder: 'asc' | 'desc'): Pokemon[] {
  return [...pokemon].sort((a, b) => {
    let aValue: number | string
    let bValue: number | string

    switch (sortBy) {
      case 'name':
        aValue = a.name
        bValue = b.name
        break
      case 'height':
        aValue = a.height
        bValue = b.height
        break
      case 'weight':
        aValue = a.weight
        bValue = b.weight
        break
      default:
        aValue = a.id
        bValue = b.id
    }

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortOrder === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    return sortOrder === 'asc' 
      ? (aValue as number) - (bValue as number)
      : (bValue as number) - (aValue as number)
  })
}

export function filterPokemonByType(pokemon: Pokemon[], type: string): Pokemon[] {
  if (!type) return pokemon
  return pokemon.filter(p => p.types.some(t => t.type.name === type))
}

export function getStatTotal(pokemon: Pokemon): number {
  return pokemon.stats.reduce((total, stat) => total + stat.base_stat, 0)
}
