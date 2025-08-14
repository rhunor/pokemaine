'use client'

import { useLocalStorage } from './use-local-storage'
import { useCallback, useMemo } from 'react'

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<number[]>('pokemon-favorites', [])

  const addFavorite = useCallback((pokemonId: number) => {
    setFavorites(prev => {
      if (prev.includes(pokemonId)) return prev
      return [...prev, pokemonId]
    })
  }, [setFavorites])

  const removeFavorite = useCallback((pokemonId: number) => {
    setFavorites(prev => prev.filter(id => id !== pokemonId))
  }, [setFavorites])

  const toggleFavorite = useCallback((pokemonId: number) => {
    setFavorites(prev => {
      const isFavorite = prev.includes(pokemonId)
      if (isFavorite) {
        return prev.filter(id => id !== pokemonId)
      } else {
        return [...prev, pokemonId]
      }
    })
  }, [setFavorites])

  const isFavorite = useCallback((pokemonId: number) => {
    return favorites.includes(pokemonId)
  }, [favorites])

  const favoriteCount = useMemo(() => favorites.length, [favorites])

  return {
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    favoriteCount,
  }
}