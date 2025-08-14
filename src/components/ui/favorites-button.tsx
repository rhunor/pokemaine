
'use client'

import { Heart } from 'lucide-react'
import { useFavorites } from '@/lib/hooks/use-favorites'
import { cn } from '@/lib/utils/cn'

interface FavoritesButtonProps {
  pokemonId: number
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function FavoritesButton({ pokemonId, className, size = 'md' }: FavoritesButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const favorite = isFavorite(pokemonId)

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(pokemonId)
  }

  const sizeClasses = {
    sm: 'p-1',
    md: 'p-2',
    lg: 'p-3'
  }

  const iconSizes = {
    sm: 14,
    md: 16,
    lg: 20
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        'rounded-full transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
        favorite 
          ? 'bg-red-500 text-white shadow-lg hover:bg-red-600' 
          : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800 shadow-md',
        sizeClasses[size],
        className
      )}
      aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart 
        size={iconSizes[size]} 
        className={favorite ? 'fill-current' : ''} 
      />
    </button>
  )
}
