import './globals.css'
import './revision.css'
import './interactions.css'
import Shell from '../components/Shell'
import { bootScript } from '../components/scenes'

const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL

export const metadata = {
  metadataBase: new URL(vercelDomain
    ? 'https://' + vercelDomain
    : 'https://parikshat-lunarfolio.earnedflute5.chatgpt.site'),
  title: 'Parikshat Singh — Lunarfolio',
  description: '',
  openGraph: {
    title: 'Parikshat Singh — Lunarfolio',
    description: 'A lunar field guide to my work in software, AI, and game development.',
    images: [{ url: '/media/arrival.webp', alt: 'An astronaut on the lunar surface looking toward Earth' }],
  },
}

export const viewport = { themeColor: '#0b0c0c' }

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" as="font" href="/fonts/barlow-condensed-bold.woff2" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
