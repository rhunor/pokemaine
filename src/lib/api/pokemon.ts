import type { Pokemon, PokemonListResponse, PokemonType } from '@/types/pokemon'

const BASE_URL = 'https://pokeapi.co/api/v2'

export class PokemonAPIError extends Error {
  constructor(message: string, public status?: number) {
    super(message)
    this.name = 'PokemonAPIError'
  }
}

export const pokemonApi = {
  async getPokemonList(offset = 0, limit = 20, signal?: AbortSignal): Promise<PokemonListResponse> {
    const response = await fetch(
      `${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`,
      { 
        signal,
        next: { revalidate: 300 }, // Cache for 5 minutes
      }
    )
    
    if (!response.ok) {
      throw new PokemonAPIError(`Failed to fetch Pokemon list: ${response.statusText}`, response.status)
    }
    
    return response.json()
  },

  async getPokemon(idOrName: string | number, signal?: AbortSignal): Promise<Pokemon> {
    const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`, {
      signal,
      next: { revalidate: 3600 }, // Cache for 1 hour
    })
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new PokemonAPIError(`Pokemon "${idOrName}" not found`, 404)
      }
      throw new PokemonAPIError(`Failed to fetch Pokemon: ${response.statusText}`, response.status)
    }
    
    return response.json()
  },

  async getPokemonType(type: string, signal?: AbortSignal): Promise<PokemonType> {
    const response = await fetch(`${BASE_URL}/type/${type}`, { signal })
    
    if (!response.ok) {
      throw new PokemonAPIError(`Failed to fetch Pokemon type: ${response.statusText}`, response.status)
    }
    
    return response.json()
  },

  async getMultiplePokemon(names: string[], signal?: AbortSignal): Promise<Pokemon[]> {
    const promises = names.map(name => this.getPokemon(name, signal))
    return Promise.all(promises)
  }
}
