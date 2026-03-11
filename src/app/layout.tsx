import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Suspense } from 'react'

import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import ThemeMenu from '@/components/Theme/ThemeMenu'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })

const title = 'Daniel Cok | AI Entrepreneur & Full-Stack Developer'
const description = "AI entrepreneur and full-stack developer from Slovakia. Founder of 3 AI platforms: SmartLex (AI legal assistant, 150+ lawyers), Prebi (AI voice assistant, 4.8/5 rating), and BeRelevant (GEO platform for AI search visibility). Also teaching 1200+ kids to code through Mladi Programatori."
const url = process.env.NEXT_PUBLIC_SITE_URL

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Daniel Cok',
    'AI Entrepreneur',
    'Full-Stack Developer',
    'SmartLex',
    'AI Legal Assistant',
    'Prebi',
    'AI Voice Assistant',
    'BeRelevant',
    'GEO',
    'Generative Engine Optimization',
    'AI Search Visibility',
    'Mladi Programatori',
    'Slovakia',
    'Bratislava',
    'Nitra',
    'AI Founder',
    'Legal Tech',
    'Voice AI',
    'RAG',
    'LangChain',
    'Next.js',
    'React',
    'TypeScript',
    'Node.js',
    'Go',
    'QdrantDB',
    'AI Platforms',
    'Build in Public',
    'Slovak AI',
    'AI Startup Slovakia',
  ],
  category: 'technology',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL!),
  alternates: {
    canonical: url,
    languages: {
      'en-US': url,
      'sk-SK': `${url}?lang=sk`,
    },
  },
  openGraph: {
    title: 'Daniel Cok | AI Entrepreneur & Full-Stack Developer',
    description: 'Daniel Cok - AI entrepreneur from Slovakia. Founder of SmartLex (AI legal assistant), Prebi (AI voice assistant), and BeRelevant (GEO platform). Building 3 AI platforms solving real business problems.',
    url,
    siteName: 'Daniel Cok - AI Entrepreneur',
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Daniel Cok | AI Entrepreneur & Full-Stack Developer',
      },
    ],
    locale: 'en_US',
    alternateLocale: 'sk_SK',
  },
  twitter: {
    title: 'Daniel Cok | AI Entrepreneur & Full-Stack Developer',
    description: 'AI entrepreneur from Slovakia. Founder of SmartLex, Prebi, and BeRelevant - 3 AI platforms solving real business problems.',
    card: 'summary_large_image',
    creator: '@DanielCok',
    site: '@DanielCok',
    images: [
      {
        url: '/twitter-image.png',
        alt: 'Daniel Cok | AI Entrepreneur & Full-Stack Developer',
      },
    ],
  },
  authors: [{ name: 'Daniel Cok', url: 'https://danielcok.com' }],
  publisher: 'Daniel Cok',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'abc123def456',
  },
  other: {
    'msapplication-TileColor': '#011627',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#011627',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="dark" className={inter.className}>
      <body>
        <header>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
        </header>
        {children}
        <Suspense fallback={null}>
          <ThemeMenu />
        </Suspense>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `}
        </Script>
      </body>
    </html>
  )
}