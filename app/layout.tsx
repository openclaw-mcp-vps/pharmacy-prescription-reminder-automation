import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RxRemind — Automate Prescription Refill Reminders',
  description: 'Automated SMS/email reminders for prescription refills. Track adherence, integrate with pharmacy systems, and keep patients on schedule.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="85ee44c4-fbdd-414e-a37a-a9183c7b6253"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
