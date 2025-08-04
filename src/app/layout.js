import './globals.css'
import Navbar from './components/Navbar'
import { Toaster } from 'sonner'
import { CartProvider } from '../context/CartContext'


export const metadata = {
  title: 'MPSAI Firecracker',
  description: 'Light up your celebration!',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="p-4">{children}</main>
          <Toaster richColors position="top-center" />
        </CartProvider>
      </body>
    </html>
  )
}
