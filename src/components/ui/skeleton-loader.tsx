import { cn } from '@/lib/utils/cn'

interface SkeletonLoaderProps {
  className?: string
}

export function SkeletonLoader({ className }: SkeletonLoaderProps) {
  return (
    <div className={cn('animate-pulse', className)}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Image skeleton */}
        <div className="h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
          <div className="w-24 h-24 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
        </div>
        
        {/* Content skeleton */}
        <div className="p-4">
          {/* Title */}
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
          
          {/* Types */}
          <div className="flex gap-2 mb-3">
            <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
            <div className="h-6 w-20 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
          
          {/* Stats */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <div className="h-4 w-12 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="h-4 w-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-4 w-14 bg-gray-200 dark:bg-gray-700 rounded"></div>
              <div className="h-4 w-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
          
          {/* View details */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
            <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
