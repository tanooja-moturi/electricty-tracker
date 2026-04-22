import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import Link from 'next/link'
import './globals.css'

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: 'Electricity Bill Calculator India',
  description: 'Calculate your electricity bill with slab-based tariffs for all Indian states',
  generator: 'v0.app',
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
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geist.className} antialiased bg-gray-100`}>
        
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>

          <div className="flex min-h-screen pb-16 md:pb-0">

            {/* Sidebar (Desktop) */}
            <aside className="hidden md:flex flex-col w-64 bg-white shadow-lg p-5">
              <h2 className="text-xl font-bold mb-6">⚡ Dashboard</h2>

              <nav className="flex flex-col gap-1 text-gray-700">
                <Link href="/" className="flex items-center gap-2 hover:text-blue-500 py-2 px-3 rounded-lg hover:bg-blue-50 transition">🏠 Home</Link>
                <Link href="/calculator" className="flex items-center gap-2 hover:text-blue-500 py-2 px-3 rounded-lg hover:bg-blue-50 transition">🧮 Calculator</Link>
                <Link href="/smart-scheduling" className="flex items-center gap-2 hover:text-green-500 py-2 px-3 rounded-lg hover:bg-green-50 transition">📅 Smart Scheduling</Link>
                <Link href="/analytics" className="flex items-center gap-2 hover:text-purple-500 py-2 px-3 rounded-lg hover:bg-purple-50 transition">📊 Analytics</Link>
                <Link href="/guides" className="flex items-center gap-2 hover:text-blue-500 py-2 px-3 rounded-lg hover:bg-blue-50 transition">📘 Guides</Link>
                <Link href="/tips" className="flex items-center gap-2 hover:text-yellow-500 py-2 px-3 rounded-lg hover:bg-yellow-50 transition">💡 Tips</Link>
              </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-4 overflow-auto">
              {children}
            </main>

          </div>

          {/* Mobile Bottom Nav */}
          <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
            <div className="grid grid-cols-6 h-16">
              <Link href="/" className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 text-xs gap-0.5 transition">
                <span className="text-lg">🏠</span><span>Home</span>
              </Link>
              <Link href="/calculator" className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 text-xs gap-0.5 transition">
                <span className="text-lg">🧮</span><span>Calc</span>
              </Link>
              <Link href="/smart-scheduling" className="flex flex-col items-center justify-center text-gray-600 hover:text-green-500 text-xs gap-0.5 transition">
                <span className="text-lg">📅</span><span>Schedule</span>
              </Link>
              <Link href="/analytics" className="flex flex-col items-center justify-center text-gray-600 hover:text-purple-500 text-xs gap-0.5 transition">
                <span className="text-lg">📊</span><span>Analytics</span>
              </Link>
              <Link href="/guides" className="flex flex-col items-center justify-center text-gray-600 hover:text-blue-500 text-xs gap-0.5 transition">
                <span className="text-lg">📘</span><span>Guides</span>
              </Link>
              <Link href="/tips" className="flex flex-col items-center justify-center text-gray-600 hover:text-yellow-500 text-xs gap-0.5 transition">
                <span className="text-lg">💡</span><span>Tips</span>
              </Link>
            </div>
          </nav>

        </ThemeProvider>

        <Analytics />
      </body>
    </html>
  )
}