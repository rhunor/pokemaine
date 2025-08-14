'use client'

import { useState, useCallback, Suspense, useMemo } from 'react'
import { Heart, ArrowLeft, Search, Grid, List } from 'lucide-react'
import Link from 'next/link'
import { SearchFilters } from '@/components/ui/search-filters'
import { PokemonCard } from '@/components/ui/pokemon-card'
import { SkeletonLoader } from '@/components/ui/skeleton-loader'
import { useFavorites } from '@/lib/hooks/use-favorites'
import { usePokemonSearch } from '@/lib/hooks/use-pokemon'
import { cn, sortPokemon, filterPokemonByType } from '@/lib/utils'

function FavoritesContent() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [sortBy, setSortBy] = useState('id')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  const { favorites, favoriteCount } = useFavorites()

  // Convert favorite IDs to Pokemon names for API
  const favoriteNames = useMemo(() => 
    favorites.map(id => id.toString()), [favorites]
  )

  // Fetch Pokemon data for all favorites
  const { 
    data: favoritePokemon = [], 
    isLoading, 
    error 
  } = usePokemonSearch(favoriteNames)

  const handleSearchChange = useCallback((search: string) => {
    setSearchQuery(search)
  }, [])

  const handleTypeChange = useCallback((type: string) => {
    setTypeFilter(type)
  }, [])

  const handleSortChange = useCallback((newSortBy: string, newSortOrder: 'asc' | 'desc') => {
    setSortBy(newSortBy)
    setSortOrder(newSortOrder)
  }, [])

  // Filter and sort favorites
  const filteredFavorites = useMemo(() => {
    let filtered = favoritePokemon

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply type filter
    if (typeFilter) {
      filtered = filterPokemonByType(filtered, typeFilter)
    }

    // Apply sorting
    return sortPokemon(filtered, sortBy, sortOrder)
  }, [favoritePokemon, searchQuery, typeFilter, sortBy, sortOrder])

  if (favoriteCount === 0) {
    return (
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Explorer</span>
          </Link>
        </div>

        <div className="text-center py-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Heart className="w-16 h-16 text-gray-400 dark:text-gray-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            No Favorites Yet
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Start exploring to discover amazing Pokémon and add them to your favorites collection
          </p>
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          >
            <Search size={20} />
            Start Exploring Pokémon
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Explorer</span>
        </Link>
      </div>

      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Heart className="w-8 h-8 text-red-500 fill-current" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            My Favorites
          </h1>
        </div>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          {favoriteCount === 1 
            ? 'You have 1 favorite Pokémon' 
            : `You have ${favoriteCount} favorite Pokémon`
          }
        </p>
      </div>

      {/* Search and Filters */}
      <div className="max-w-4xl mx-auto">
        <SearchFilters
          onSearchChange={handleSearchChange}
          onTypeChange={handleTypeChange}
          onSortChange={handleSortChange}
        />
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {filteredFavorites.length === favoriteCount 
            ? `Showing all ${favoriteCount} favorites`
            : `Showing ${filteredFavorites.length} of ${favoriteCount} favorites`
          }
        </div>
        
        <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
              viewMode === 'grid'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            )}
          >
            <Grid size={16} />
            Grid
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
              viewMode === 'list'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            )}
          >
            <List size={16} />
            List
          </button>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className={cn(
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        )}>
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonLoader key={i} />
          ))}
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-12">
          <div className="text-red-500 dark:text-red-400 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Failed to Load Favorites
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            There was an error loading your favorite Pokémon
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty Search Results */}
      {!isLoading && !error && filteredFavorites.length === 0 && favoriteCount > 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            No Favorites Match Your Search
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try adjusting your search terms or filters
          </p>
        </div>
      )}

      {/* Favorites Grid/List */}
      {!isLoading && !error && filteredFavorites.length > 0 && (
        <div className={cn(
          'animate-fade-in',
          viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4'
        )}>
          {filteredFavorites.map((pokemon) => (
            <PokemonCard 
              key={pokemon.id} 
              pokemon={pokemon} 
              showStats={viewMode === 'list'} 
              className={cn(
                'transition-all duration-300 hover:scale-105',
                viewMode === 'list' && 'flex flex-row items-center p-4 h-32'
              )}
            />
          ))}
        </div>
      )}

      {/* Back to Top Button */}
      {filteredFavorites.length > 12 && (
        <div className="flex justify-center pt-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Back to Top
          </button>
        </div>
      )}
    </div>
  )
}

export default function FavoritesPage() {
  return (
    <Suspense fallback={
      <div className="space-y-8">
        <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="text-center">
          <div className="h-10 w-64 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-4 animate-pulse"></div>
          <div className="h-6 w-96 bg-gray-200 dark:bg-gray-700 rounded mx-auto animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonLoader key={i} />
          ))}
        </div>
      </div>
    }>
      <FavoritesContent />
    </Suspense>
  )
}
