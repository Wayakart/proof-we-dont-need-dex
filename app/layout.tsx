import './globals.css'

export const metadata = {
  title: 'Pump.fun Ownership Proof of Concept',
  description: 'Proving that free token metadata updates are possible',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
