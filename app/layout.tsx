import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'How to Get Rid Of - Fast & Easy Solutions for Common Problems',
    template: '%s | How to Get Rid Of'
  },
  description: 'Find fast and easy solutions to get rid of common problems like ants, mold, stress, and more. Expert tips, DIY methods, and proven solutions.',
  keywords: 'how to get rid of, pest control, home remedies, DIY solutions, cleaning tips, problem solving',
  authors: [{ name: 'How to Get Rid Of Team' }],
  creator: 'How to Get Rid Of',
  publisher: 'How to Get Rid Of',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://howtogetridof.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'How to Get Rid Of - Fast & Easy Solutions',
    description: 'Find fast and easy solutions to get rid of common problems like ants, mold, stress, and more.',
    url: 'https://howtogetridof.org',
    siteName: 'How to Get Rid Of',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'How to Get Rid Of - Solutions for Common Problems',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Get Rid Of - Fast & Easy Solutions',
    description: 'Find fast and easy solutions to get rid of common problems like ants, mold, stress, and more.',
    images: ['/og-image.jpg'],
  },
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
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
        
        {/* Google AdSense */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_PUBLISHER_ID"
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 