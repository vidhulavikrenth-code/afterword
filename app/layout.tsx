import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Inter, Manrope } from 'next/font/google'
import { ApplicationShell } from '@/components/application-shell'
import { DemoProvider } from '@/lib/demo-state'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'afterword. — Living health information',
  description:
    "Information shouldn't outlive its accuracy. An interactive concept prototype that connects health claims to their evidence and recalls outdated information when science changes.",
  generator: 'v0.app',
  icons: { icon: '/afterword-logo.png', apple: '/afterword-logo.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#8A1011',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-GB"
      className={`${inter.variable} ${manrope.variable} ${plexMono.variable} bg-white`}
    >
      <body className="antialiased">
        <DemoProvider>
          <ApplicationShell>{children}</ApplicationShell>
        </DemoProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
