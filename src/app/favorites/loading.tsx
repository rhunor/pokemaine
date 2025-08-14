import { SkeletonLoader } from '@/components/ui/skeleton-loader'

export default function FavoritesLoading() {
  return (
    <div className="space-y-8">
      {/* Back button skeleton */}
      <div className="h-6 w-24 bg-muted rounded animate-pulse"></div>
      
      {/* Header skeleton */}
      <div className="text-center">
        <div className="h-10 w-64 bg-muted rounded mx-auto mb-4 animate-pulse"></div>
        <div className="h-6 w-96 bg-muted rounded mx-auto animate-pulse"></div>
      </div>
      
      {/* Search filters skeleton */}
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="h-12 bg-muted rounded animate-pulse"></div>
        <div className="h-32 bg-muted rounded animate-pulse"></div>
      </div>
      
      {/* Content skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonLoader key={i} />
        ))}
      </div>
    </div>
  )
}