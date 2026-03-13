import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  metadataBase: new URL('https://indian-nari-app.vercel.app'),
  title: {
    template: '%s | Indian Nari App',
    default: 'Indian Nari App | Premium Women\'s Fashion',
  },
  description: 'Shop the latest premium women\'s apparel, innerwear, and makeup on the Indian Nari App.',
  keywords: ['indian wear', 'women fashion', 'makeup', 'sarees', 'kurtas', 'innerwear'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main>
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
