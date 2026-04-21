import './globals.css'
import Navbar from './components/Navbar'
import { Toaster } from 'sonner'
import { CartProvider } from '../context/CartContext'
import { WishlistProvider } from '../context/WishlistContext'
import { SettingsProvider } from '../context/SettingsContext'
import ThemeSync from './components/ThemeSync'  // ✅ Add this import

export const metadata = {
  title: 'MPSAI Firecracker',
  description: 'Light up your celebration!',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SettingsProvider>
          <CartProvider>
            <WishlistProvider>
              <ThemeSync />  {/* ✅ Add this component */}
              <Navbar />
              <main className="p-4">{children}</main>
              <Toaster richColors position="top-center" />
            </WishlistProvider>
          </CartProvider>
        </SettingsProvider>
      </body>
    </html>
  )
}