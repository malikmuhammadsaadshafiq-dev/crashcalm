import type { Metadata, Viewport } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#7C3AED',
}

export const metadata: Metadata = {
  title: 'CrashCalm | Panic-Soothing Portfolio Analyzer',
  description: 'Stop panic-selling your 401k. See exactly how your specific holdings always recover from crashes using historical data. Data-driven reassurance for stressed investors.',
  keywords: ['portfolio analyzer', 'panic selling', 'stock market recovery', 'investment psychology', '401k', 'brokerage', 'market crashes', 'sequence of returns risk'],
  authors: [{ name: 'CrashCalm' }],
  openGraph: {
    title: 'CrashCalm - Don\'t Panic Sell',
    description: 'Historical proof your portfolio recovers from crashes. Personalized recovery timelines for your exact holdings.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CrashCalm',
    description: 'Panic-soothing portfolio analyzer',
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
    <html lang="en" className={spaceGrotesk.variable}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        />
        <style>{`
          :root {
            --color-primary: #7C3AED;
            --color-secondary: #EC4899;
            --color-primary-rgb: 124, 58, 237;
            --color-secondary-rgb: 236, 72, 153;
          }
        `}</style>
      </head>
      <body className={`${spaceGrotesk.className} antialiased bg-slate-50 text-slate-900`}>
        {children}
      </body>
    </html>
  )
}