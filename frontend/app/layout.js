import './globals.css'

export const metadata = {
  title: 'UPSC Answer Evaluator',
  description: 'AI-powered UPSC answer evaluation system',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
