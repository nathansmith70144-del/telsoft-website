export const metadata = {
  title: "TELSOFT — Modern SaaS & Software Solutions",

  description:
    "TELSOFT builds scalable SaaS platforms, premium UI/UX, web development, automation systems, and modern digital products.",

  keywords: [
    "TELSOFT",
    "SaaS",
    "Web Development",
    "UI UX",
    "Software House",
    "Automation",
  ],
};
import './globals.css'
import { Space_Grotesk, Inter } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable}`}
      >
        {children}
      </body>
    </html>
  )
}