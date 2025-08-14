'use client'

import { useEffect } from 'react'
import { AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react'
import Link from 'next/link'

export default function FavoritesError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Favorites page error:', error)
  }, [error])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Explorer</span>
        </Link>
      </div>
      
      <div className="bg-card text-card-foreground rounded-xl shadow-lg border border-border p-8 text-center">
        <AlertTriangle className="w-16 h-16 text-destructive mx-auto mb-4" />
        
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Something Went Wrong
        </h2>
        
        <p className="text-muted-foreground mb-6">
          An error occurred while loading your favorites collection.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground rounded-lg hover:bg-accent transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ml-3"
          >
            <ArrowLeft size={16} />
            Back to Explorer
          </Link>
        </div>
      </div>
    </div>
  )
}