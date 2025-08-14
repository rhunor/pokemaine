'use client'

import { useState, useCallback, Suspense } from 'react'
import { SearchFilters } from '@/components/ui/search-filters'
import { PokemonList } from '@/components/ui/pokemon-list'
import { SkeletonLoader } from '@/components/ui/skeleton-loader'
import { useFavorites } from '@/lib/hooks/use-favorites'

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [sortBy, setSortBy] = useState('id')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  
  const { favorites } = useFavorites()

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Pokémon Explorer
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Discover, search, and collect your favorite Pokémon with our comprehensive explorer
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

      {/* Pokemon List */}
      <Suspense fallback={
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <SkeletonLoader key={i} />
          ))}
        </div>
      }>
        <PokemonList
          searchQuery={searchQuery}
          typeFilter={typeFilter}
          sortBy={sortBy}
          sortOrder={sortOrder}
          favorites={favorites}
        />
      </Suspense>
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePage />
    </Suspense>
  )
}
