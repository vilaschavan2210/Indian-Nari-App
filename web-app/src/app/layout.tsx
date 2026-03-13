import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar';
import { CartProvider } from '@/context/CartContext';

export const metadata: Metadata = {
  title: 'Indian Nari App | Premium E-Commerce',
  description: 'Indian Nari App is a premium microservices-based e-commerce platform.',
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
