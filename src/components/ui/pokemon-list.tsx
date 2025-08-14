
'use client'

import { useMemo, useCallback, useState, useEffect } from 'react'
import { FixedSizeList as List } from 'react-window'
import InfiniteLoader from 'react-window-infinite-loader'
import { PokemonCard } from './pokemon-card'
import { SkeletonLoader } from './skeleton-loader'
import { usePokemonList, usePokemonSearch } from '@/lib/hooks/use-pokemon'
import { useDebouncedValue } from '@/lib/hooks/use-debounced-value'
import { sortPokemon, filterPokemonByType, getPokemonIdFromUrl } from '@/lib/utils/pokemon-helpers'
import type { Pokemon } from '@/types/pokemon'

interface PokemonListProps {
  searchQuery: string
  typeFilter: string
  sortBy: string
  sortOrder: 'asc' | 'desc'
  showFavoritesOnly?: boolean
  favorites?: number[]
}

export function PokemonList({ 
  searchQuery, 
  typeFilter, 
  sortBy, 
  sortOrder,
  showFavoritesOnly = false,
  favorites = []
}: PokemonListProps) {
  const [searchResults, setSearchResults] = useState<string[]>([])
  const debouncedSearch = useDebouncedValue(searchQuery, 300)

  // Get all Pokemon list for infinite scroll
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isLoadingList,
    error: listError
  } = usePokemonList()

  // Search specific Pokemon
  const { 
    data: searchedPokemon, 
    isLoading: isSearching,
    error: searchError 
  } = usePokemonSearch(searchResults)

  // Update search results when search query changes
  useEffect(() => {
    if (!debouncedSearch) {
      setSearchResults([])
      return
    }

    // Get all Pokemon names from the fetched data
    const allPokemon = data?.pages.flatMap(page => page.results) || []
    const filtered = allPokemon.filter(pokemon =>
      pokemon.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    )
    
    setSearchResults(filtered.slice(0, 20).map(p => p.name))
  }, [debouncedSearch, data])

  // Prepare the final Pokemon list
  const pokemonList = useMemo(() => {
    let list: Pokemon[] = []

    if (debouncedSearch && searchedPokemon) {
      list = searchedPokemon
    } else if (data) {
      // For non-search, we need to fetch individual Pokemon details
      // This is a simplified version - in a real app you'd implement this more efficiently
      list = []
    }

    // Apply type filter
    if (typeFilter) {
      list = filterPokemonByType(list, typeFilter)
    }

    // Apply favorites filter
    if (showFavoritesOnly) {
      list = list.filter(pokemon => favorites.includes(pokemon.id))
    }

    // Apply sorting
    return sortPokemon(list, sortBy, sortOrder)
  }, [debouncedSearch, searchedPokemon, data, typeFilter, sortBy, sortOrder, showFavoritesOnly, favorites])

  // For infinite loading
  const allResults = data?.pages.flatMap(page => page.results) || []
  const itemCount = hasNextPage ? allResults.length + 1 : allResults.length
  const isItemLoaded = (index: number) => !!allResults[index]

  const loadMoreItems = useCallback(() => {
    if (!isFetchingNextPage) {
      fetchNextPage()
    }
  }, [fetchNextPage, isFetchingNextPage])

  // Grid layout calculations
  const [containerWidth, setContainerWidth] = useState(1200)
  const itemWidth = 300
  const itemHeight = 400
  const gap = 20
  const itemsPerRow = Math.floor((containerWidth + gap) / (itemWidth + gap))

  useEffect(() => {
    const updateWidth = () => {
      setContainerWidth(window.innerWidth - 64) // Account for padding
    }
    
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  // Row renderer for virtualized list
  const Row = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const startIndex = index * itemsPerRow
    const endIndex = Math.min(startIndex + itemsPerRow, pokemonList.length)
    const rowItems = pokemonList.slice(startIndex, endIndex)

    if (rowItems.length === 0 && hasNextPage) {
      return (
        <div style={style} className="flex justify-center items-center">
          <SkeletonLoader />
        </div>
      )
    }

    return (
      <div style={style} className="flex gap-5 px-2">
        {rowItems.map((pokemon) => (
          <div key={pokemon.id} style={{ width: itemWidth }}>
            <PokemonCard pokemon={pokemon} showStats />
          </div>
        ))}
      </div>
    )
  }, [pokemonList, itemsPerRow, hasNextPage])

  const rowCount = Math.ceil(pokemonList.length / itemsPerRow)

  // Loading states
  if (isLoadingList && !data) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonLoader key={i} />
        ))}
      </div>
    )
  }

  // Error states
  if (listError || searchError) {
    return (
      <div className="text-center py-12">
        <div className="text-red-500 mb-4">
          <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Something went wrong
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {(listError || searchError)?.message || 'Failed to load Pokemon data'}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Try Again
        </button>
      </div>
    )
  }

  // Empty states
  if (pokemonList.length === 0 && !isSearching) {
    if (debouncedSearch) {
      return (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No Pokémon found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search or filters
          </p>
        </div>
      )
    }

    if (showFavoritesOnly) {
      return (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No favorites yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Start exploring and add some Pokémon to your favorites!
          </p>
        </div>
      )
    }
  }

  // Show search results in a simple grid (non-virtualized for better UX)
  if (debouncedSearch && pokemonList.length > 0) {
    return (
      <div>
        <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          Found {pokemonList.length} Pokémon matching "{debouncedSearch}"
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pokemonList.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} showStats />
          ))}
        </div>
      </div>
    )
  }

  // Virtualized infinite scroll for large datasets
  return (
    <div className="space-y-4">
      {pokemonList.length > 50 ? (
        <InfiniteLoader
          isItemLoaded={isItemLoaded}
          itemCount={itemCount}
          loadMoreItems={loadMoreItems}
        >
          {({ onItemsRendered, ref }) => (
            <List
              ref={ref}
              height={600}
              itemCount={rowCount}
              itemSize={itemHeight + gap}
              onItemsRendered={onItemsRendered}
              width="100%"
            >
              {Row}
            </List>
          )}
        </InfiniteLoader>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {pokemonList.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} showStats />
          ))}
        </div>
      )}
    </div>
  )
}
