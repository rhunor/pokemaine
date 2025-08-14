'use client'

import { memo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Info } from 'lucide-react'
import { cn, formatPokemonName, getTypeColor, getPokemonIdFromUrl } from '@/lib/utils'
import { useFavorites } from '@/lib/hooks/use-favorites'
import type { Pokemon } from '@/types/pokemon'

interface PokemonCardProps {
  pokemon: Pokemon
  className?: string
  showStats?: boolean
}

export const PokemonCard = memo(function PokemonCard({ 
  pokemon, 
  className,
  showStats = false 
}: PokemonCardProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const pokemonId = pokemon.id || getPokemonIdFromUrl(pokemon.url || '')
  const favorite = isFavorite(pokemonId)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(pokemonId)
  }

  const primaryType = pokemon.types[0]?.type.name || 'normal'
  const typeColor = getTypeColor(primaryType)

  return (
    <Link href={`/pokemon/${pokemonId}`} className="group block">
      <div 
        className={cn(
          'relative bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl dark:shadow-gray-900/50 transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-200 dark:border-gray-700',
          className
        )}
        style={{ 
          background: `linear-gradient(135deg, ${typeColor}15 0%, ${typeColor}05 100%)` 
        }}
      >
        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className={cn(
            'absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-200 hover:scale-110',
            favorite 
              ? 'bg-red-500 text-white shadow-lg' 
              : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800'
          )}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart 
            size={16} 
            className={favorite ? 'fill-current' : ''} 
          />
        </button>

        {/* Pokemon Image */}
        <div className="relative h-48 flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800">
          <Image
            src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
            alt={formatPokemonName(pokemon.name)}
            width={120}
            height={120}
            className="object-contain group-hover:scale-110 transition-transform duration-300 drop-shadow-lg"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = '/pokemon-placeholder.svg'
            }}
          />
          
          {/* Pokemon ID Badge */}
          <div className="absolute top-2 left-2 bg-black/20 dark:bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-full">
            #{pokemonId.toString().padStart(3, '0')}
          </div>
        </div>

        {/* Pokemon Info */}
        <div className="p-4 pt-0 bg-white dark:bg-gray-800">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {formatPokemonName(pokemon.name)}
          </h3>

          {/* Types */}
          <div className="flex gap-2 mb-3">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className="px-3 py-1 rounded-full text-xs font-medium text-white shadow-sm"
                style={{ backgroundColor: getTypeColor(type.name) }}
              >
                {formatPokemonName(type.name)}
              </span>
            ))}
          </div>

          {/* Stats Preview */}
          {showStats && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Height:</span>
                <span className="font-medium text-gray-900 dark:text-white">{pokemon.height / 10}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Weight:</span>
                <span className="font-medium text-gray-900 dark:text-white">{pokemon.weight / 10}kg</span>
              </div>
            </div>
          )}

          {/* View Details Indicator */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <span className="text-sm text-gray-500 dark:text-gray-400">View Details</span>
            <Info size={16} className="text-gray-400 dark:text-gray-500 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" />
          </div>
        </div>
      </div>
    </Link>
  )
})