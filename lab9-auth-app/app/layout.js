import Navbar from './navbar'

export const metadata = {
  title: 'Lab 9 Auth'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{padding: '16px'}}>
          {children}
        </main>
      </body>
    </html>
  )
}
