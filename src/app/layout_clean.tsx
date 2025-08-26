import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ToastProvider } from '@/components/ui/Toast'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'TechStore - Tecnología Premium a los Mejores Precios',
  description: 'Descubre los productos tecnológicos más innovadores con envío gratuito y garantía extendida. iPhone, MacBook, Gaming y más.',
  keywords: 'tecnología, ecommerce, iPhone, MacBook, gaming, electrónicos',
  authors: [{ name: 'TechStore' }],
  creator: 'TechStore',
  publisher: 'TechStore',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://techstore.com',
    siteName: 'TechStore',
    title: 'TechStore - Tecnología Premium',
    description: 'Los mejores productos tecnológicos con envío gratuito',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TechStore - Tecnología Premium'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechStore - Tecnología Premium',
    description: 'Los mejores productos tecnológicos con envío gratuito',
    images: ['/og-image.jpg']
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-inter antialiased bg-white">
        <ToastProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ToastProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
