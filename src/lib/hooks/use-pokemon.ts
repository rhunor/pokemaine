'use client'

import { useQuery, useInfiniteQuery, UseQueryOptions } from '@tanstack/react-query'
import { pokemonApi } from '@/lib/api/pokemon'
import type { Pokemon, PokemonListResponse } from '@/types/pokemon'

export function usePokemon(idOrName: string | number, options?: Partial<UseQueryOptions<Pokemon>>) {
  return useQuery({
    queryKey: ['pokemon', idOrName],
    queryFn: ({ signal }) => pokemonApi.getPokemon(idOrName, signal),
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    ...options,
  })
}

export function usePokemonList() {
  return useInfiniteQuery({
    queryKey: ['pokemon-list'],
    queryFn: ({ pageParam = 0, signal }) => pokemonApi.getPokemonList(pageParam, 20, signal),
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.next) return undefined
      return allPages.length * 20
    },
    initialPageParam: 0,
    staleTime: 5 * 60 * 1000,
    retry: 3,
  })
}

export function usePokemonSearch(names: string[]) {
  return useQuery({
    queryKey: ['pokemon-search', names],
    queryFn: ({ signal }) => pokemonApi.getMultiplePokemon(names, signal),
    enabled: names.length > 0,
    staleTime: 10 * 60 * 1000, // 10 minutes for search results
    retry: 2,
  })
}