'use client'

import { useCallback, useEffect, useState } from 'react'
import { Search, Filter, SortAsc, SortDesc, X } from 'lucide-react'
import { useDebouncedValue } from '@/lib/hooks/use-debounced-value'
import { useUrlState } from '@/lib/hooks/use-url-state'
import { POKEMON_TYPES, SORT_OPTIONS } from '@/lib/constants/pokemon-types'
import { cn, formatPokemonName } from '@/lib/utils'

interface SearchFiltersProps {
  onSearchChange: (search: string) => void
  onTypeChange: (type: string) => void
  onSortChange: (sortBy: string, sortOrder: 'asc' | 'desc') => void
  className?: string
}

export function SearchFilters({ 
  onSearchChange, 
  onTypeChange, 
  onSortChange,
  className 
}: SearchFiltersProps) {
  const { getParam, updateUrl } = useUrlState()
  
  const [search, setSearch] = useState(() => getParam('search'))
  const [type, setType] = useState(() => getParam('type'))
  const [sortBy, setSortBy] = useState(() => getParam('sortBy') || 'id')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>(() => 
    (getParam('sortOrder') as 'asc' | 'desc') || 'asc'
  )
  const [showFilters, setShowFilters] = useState(false)

  const debouncedSearch = useDebouncedValue(search, 300)

  // Update URL and notify parent when values change
  useEffect(() => {
    updateUrl({ search: debouncedSearch })
    onSearchChange(debouncedSearch)
  }, [debouncedSearch, updateUrl, onSearchChange])

  useEffect(() => {
    updateUrl({ type })
    onTypeChange(type)
  }, [type, updateUrl, onTypeChange])

  useEffect(() => {
    updateUrl({ sortBy, sortOrder })
    onSortChange(sortBy, sortOrder)
  }, [sortBy, sortOrder, updateUrl, onSortChange])

  const handleClearFilters = useCallback(() => {
    setSearch('')
    setType('')
    setSortBy('id')
    setSortOrder('asc')
    updateUrl({ search: null, type: null, sortBy: null, sortOrder: null })
  }, [updateUrl])

  const toggleSortOrder = useCallback(() => {
    setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
  }, [])

  const hasActiveFilters = search || type || sortBy !== 'id' || sortOrder !== 'asc'

  return (
    <div className={cn('space-y-4', className)}>
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
        <input
          type="text"
          placeholder="Search Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground placeholder-muted-foreground"
          aria-label="Search Pokémon"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Filter Toggle */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors',
            showFilters 
              ? 'bg-primary/10 border-primary text-primary'
              : 'bg-background border-border text-foreground hover:bg-accent'
          )}
        >
          <Filter size={16} />
          <span>Filters</span>
          {hasActiveFilters && (
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-sm text-muted-foreground hover:text-foreground underline"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-muted p-4 rounded-lg border border-border space-y-4">
          {/* Type Filter */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full p-2 border border-border rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
            >
              <option value="">All Types</option>
              {POKEMON_TYPES.map((pokemonType) => (
                <option key={pokemonType} value={pokemonType}>
                  {formatPokemonName(pokemonType)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Options */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Sort By
            </label>
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex-1 p-2 border border-border rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                onClick={toggleSortOrder}
                className={cn(
                  'p-2 border border-border rounded-md hover:bg-accent transition-colors',
                  sortOrder === 'desc' 
                    ? 'bg-primary/10 border-primary text-primary'
                    : 'bg-background text-foreground'
                )}
                aria-label={`Sort ${sortOrder === 'asc' ? 'ascending' : 'descending'}`}
              >
                {sortOrder === 'asc' ? <SortAsc size={16} /> : <SortDesc size={16} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
