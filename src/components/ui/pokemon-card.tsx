'use client'

import { memo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Info } from 'lucide-react'
import {  formatPokemonName, getTypeColorClass, getTypeColor, getPokemonIdFromUrl } from '@/lib/utils/pokemon-helpers'
import { cn } from '@/lib/utils/cn'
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
  const typeColorClass = getTypeColorClass(primaryType)
  const typeColor = getTypeColor(primaryType)

  return (
    <Link href={`/pokemon/${pokemonId}`} className="group block">
      <div 
        className={cn(
          'relative bg-card text-card-foreground rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-border',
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
              ? 'bg-destructive text-destructive-foreground shadow-lg' 
              : 'bg-card/80 text-muted-foreground hover:bg-card'
          )}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart 
            size={16} 
            className={favorite ? 'fill-current' : ''} 
          />
        </button>

        {/* Pokemon Image */}
        <div className="relative h-48 flex items-center justify-center p-4">
          <Image
            src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
            alt={formatPokemonName(pokemon.name)}
            width={120}
            height={120}
            className="object-contain group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = '/pokemon-placeholder.svg'
            }}
          />
          
          {/* Pokemon ID Badge */}
          <div className="absolute top-2 left-2 bg-black/20 text-white text-xs font-bold px-2 py-1 rounded-full">
            #{pokemonId.toString().padStart(3, '0')}
          </div>
        </div>

        {/* Pokemon Info */}
        <div className="p-4 pt-0">
          <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {formatPokemonName(pokemon.name)}
          </h3>

          {/* Types */}
          <div className="flex gap-2 mb-3">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className={cn(
                  'px-3 py-1 rounded-full text-xs font-medium text-white',
                  getTypeColorClass(type.name)
                )}
              >
                {formatPokemonName(type.name)}
              </span>
            ))}
          </div>

          {/* Stats Preview */}
          {showStats && (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Height:</span>
                <span className="font-medium">{pokemon.height / 10}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Weight:</span>
                <span className="font-medium">{pokemon.weight / 10}kg</span>
              </div>
            </div>
          )}

          {/* View Details Indicator */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
            <span className="text-sm text-muted-foreground">View Details</span>
            <Info size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </div>
      </div>
    </Link>
  )
})