import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Footer } from '@/components/footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'SmartFarm OS',
  description: 'AI-powered platform for sustainable farming',
  generator: 'v0.dev',
}

const navLinks = [
  { href: '/ai-disease-predictor', label: 'AI Disease Predictor' },
  { href: '/ai-sustainable-planning', label: 'AI Planning' },
  { href: '/farm-hub', label: 'Farm Hub' },
  { href: '/task-management', label: 'Tasks' },
  { href: '/financial', label: 'Financial' },
  { href: '/weather', label: 'Weather' },
  { href: '/community', label: 'Community' },
  { href: '/blog', label: 'Blog' },
  { href: '/gamification', label: 'Gamification' },
  { href: '/agri-assistant', label: 'Agri-Assistant' },
  { href: '/settings', label: 'Settings' },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <nav className="w-full bg-white/80 border-b border-border sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-3">
              <Link href="/" className="font-bold text-xl text-green-700">SmartFarm OS</Link>
              <div className="flex flex-wrap gap-2 mt-2 md:mt-0">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3 py-1 rounded hover:bg-green-100 text-sm font-medium text-gray-700 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
