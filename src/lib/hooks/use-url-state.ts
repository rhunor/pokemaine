'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'

export function useUrlState() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const updateUrl = useCallback((updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString())
    
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '') {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    })

    router.push(`?${params.toString()}`, { scroll: false })
  }, [router, searchParams])

  const getParam = useCallback((key: string, defaultValue = '') => {
    return searchParams.get(key) || defaultValue
  }, [searchParams])

  return {
    updateUrl,
    getParam,
    searchParams,
  }
}
