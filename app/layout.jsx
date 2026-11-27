import './globals.css'
import './revision.css'
import Shell from '../components/Shell'

export const metadata = {
  metadataBase: new URL('https://parikshat-lunarfolio.earnedflute5.chatgpt.site'),
  title: 'Parikshat Singh — Lunarfolio',
  description: 'Explore the software, signal-processing experiments, and games of Parikshat Singh through an interactive lunar portfolio.',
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
        <script dangerouslySetInnerHTML={{__html:"try{if(!sessionStorage.getItem('lunar-entered'))document.documentElement.dataset.entryLoading='true'}catch{}"}} />
        <link rel="preload" as="font" href="/fonts/barlow-condensed-bold.woff2" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/media/arrival.webp" fetchPriority="high" />
      </head>
      <body><Shell>{children}</Shell></body>
    </html>
  )
}
