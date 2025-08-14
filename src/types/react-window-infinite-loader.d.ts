declare module 'react-window-infinite-loader' {
  import { ComponentType } from 'react'
  import { FixedSizeList } from 'react-window'

  export interface InfiniteLoaderProps {
    isItemLoaded: (index: number) => boolean
    itemCount: number
    loadMoreItems: (startIndex: number, stopIndex: number) => Promise<void> | void
    children: (props: {
      onItemsRendered: (props: {
        visibleStartIndex: number
        visibleStopIndex: number
        overscanStartIndex: number
        overscanStopIndex: number
      }) => void
      ref: (ref: FixedSizeList | null) => void
    }) => React.ReactElement
  }

  declare const InfiniteLoader: ComponentType<InfiniteLoaderProps>
  export default InfiniteLoader
}
