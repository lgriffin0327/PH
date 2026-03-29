import './globals.css'
import LayoutShell from './components/LayoutShell'

export const metadata = {
  title: "Pastor's Heart Counseling",
  description: 'Christian counseling services',
  openGraph: {
    title: "Pastor's Heart Counseling",
    description: 'Christian counseling services',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: "Pastor's Heart Counseling",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Playfair+Display:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <meta property="og:image" content="/og.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
      </head>
      <body className="font-sans flex flex-col min-h-screen">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  )
}
