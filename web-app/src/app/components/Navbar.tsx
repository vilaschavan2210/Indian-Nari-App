"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { state } = useCart();
  
  return (
    <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid var(--card-border)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* Logo */}
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.05em' }}>
          <span className="text-gradient">Indian Nari</span> App
        </Link>
        
        {/* Navigation */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link href="/products" className="nav-link">Catalog</Link>
          <Link href="/categories" className="nav-link">Categories</Link>
          <Link href="/deals" className="nav-link">Deals</Link>
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link href="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontWeight: 500, marginRight: '0.5rem' }}>
            Login
          </Link>
          <button style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.2rem' }}>
            🔍
          </button>
          
          <Link href="/cart" className="btn btn-primary" style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1.25rem', position: 'relative' }}>
            <span>🛒</span>
            <span>Cart</span>
            
            {/* Dynamic Cart Badge */}
            {state.totalItems > 0 && (
              <span style={{ 
                position: 'absolute', top: '-8px', right: '-8px', 
                background: 'var(--accent)', color: 'white', 
                borderRadius: '50%', width: '24px', height: '24px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.75rem', fontWeight: 'bold'
              }}>
                {state.totalItems}
              </span>
            )}
          </Link>
        </div>

      </div>
    </header>
  );
}
