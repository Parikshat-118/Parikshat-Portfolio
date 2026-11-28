import './globals.css'
import './revision.css'
import './interactions.css'
import Shell from '../components/Shell'
import { bootScript, homePhotos, photoUrl } from '../components/scenes'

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
    images: [{ url: photoUrl(homePhotos[0]), alt: 'Golden columns of gas and dust in Webb’s near-infrared portrait of the Pillars of Creation' }],
  },
}

export const viewport = { themeColor: '#0b0c0c' }

export default function Layout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" as="font" href="/fonts/barlow-condensed-bold.woff2" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body id="top"><Shell>{children}</Shell></body>
    </html>
  )
}
