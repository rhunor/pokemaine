
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { QueryProvider } from '@/components/providers/query-provider'
import { ThemeProvider } from '@/components/providers/theme-provider'
import { Header } from '@/components/layout/header'
import { ErrorBoundary } from '@/components/ui/error-boundary'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pokémon Explorer',
  description: 'Explore the world of Pokémon with advanced search, filtering, and favorites',
  keywords: ['pokemon', 'pokedex', 'nextjs', 'react', 'typescript'],
  authors: [{ name: 'Pokemon Explorer Team' }],
  openGraph: {
    title: 'Pokémon Explorer',
    description: 'Explore the world of Pokémon with advanced search, filtering, and favorites',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokémon Explorer',
    description: 'Explore the world of Pokémon',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <QueryProvider>
            <ErrorBoundary>
              <div className="min-h-screen bg-background text-foreground">
                <Header />
                <main className="container mx-auto px-4 py-8">
                  {children}
                </main>
              </div>
            </ErrorBoundary>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}