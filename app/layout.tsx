import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kavish Shukla | Full Stack Developer',
  description: 'Portfolio of Kavish Shukla - Full Stack Developer & Competitive Programmer. B.Tech CSE (Data Science) student passionate about building AI-powered applications.',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-zinc-900">
      <body>{children}</body>
    </html>
  )
}
