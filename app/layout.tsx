import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Thomas Jomon | Chief AI Officer',
  description:
    'Thomas Jomon – Chief AI Officer, AEC Domain Expert & Enterprise Digital Transformation Leader with 20+ years of experience across Singapore, UAE, and Kuwait.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#030712] text-white antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
