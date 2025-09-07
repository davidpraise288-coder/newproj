import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DeFi Protocol - Professional Decentralized Finance Platform',
  description: 'A professional, production-ready DeFi platform offering staking, liquidity provision, and governance features with institutional-grade security.',
  keywords: 'DeFi, decentralized finance, staking, liquidity, governance, blockchain, ethereum',
  authors: [{ name: 'DeFi Protocol Team' }],
  openGraph: {
    title: 'DeFi Protocol - Professional Decentralized Finance Platform',
    description: 'A professional, production-ready DeFi platform offering staking, liquidity provision, and governance features.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DeFi Protocol - Professional DeFi Platform',
    description: 'Professional DeFi platform with staking, liquidity, and governance.',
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
      <body className={`${inter.className} min-h-screen bg-gradient-to-br from-secondary-50 to-primary-50 dark:from-secondary-900 dark:to-primary-900`}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                style: {
                  background: '#10B981',
                },
              },
              error: {
                style: {
                  background: '#EF4444',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}