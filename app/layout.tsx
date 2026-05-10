import type { Metadata } from 'next'
import { Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-serif'
})

export const metadata: Metadata = {
  title: 'Realtors360 - Premium Real Estate Consultants in Mumbai Metropolitan Region',
  description: 'Leading real estate consultancy in Mumbai serving Thane, Navi Mumbai, and Panvel. Expert residential and commercial property solutions with 10+ years of proven expertise. Award-winning consultants for property investing and management.',
  generator: 'v0.app',
  keywords: [
    'real estate Mumbai',
    'property consultants Mumbai',
    'residential properties Thane',
    'commercial leasing Mumbai',
    'Navi Mumbai properties',
    'Panvel real estate',
    'property management Mumbai',
    'real estate investing Mumbai',
    'luxury apartments Mumbai',
    'property consulting Mumbai'
  ],
  openGraph: {
    title: 'Realtors360 - Premium Real Estate Consulting Mumbai',
    description: 'Expert real estate consultancy for residential and commercial properties across Mumbai metropolitan region including Thane, Navi Mumbai, and Panvel.',
    type: 'website',
    locale: 'en_IN',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" style={{ colorScheme: 'light' }}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#1f3d2f" />
        <meta charSet="utf-8" />
      </head>
      <body className={`${playfair.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
