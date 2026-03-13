"use client";

import { useState, useEffect } from 'react';
import { getProducts, Product } from '@/lib/api';
import ProductCard from '../components/ProductCard';

export default function DealsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDeals() {
      // For Deals, we'll fetch all products but only display a subset as "Deals"
      const data = await getProducts();
      // Let's artificially use the first 3 products as deals or filter by some criteria
      // Since we don't have a discount field, let's just reverse the array and take the top 4
      const mockDeals = [...data].reverse().slice(0, 4);
      
      setProducts(mockDeals);
      setLoading(false);
    }
    fetchDeals();
  }, []);

  return (
    <div className="container" style={{ padding: '4rem 2rem', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="glass" style={{ display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.875rem', fontWeight: 500, color: 'var(--accent)', marginBottom: '1rem' }} >
          🔥 Limited Time Offers
        </div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Exclusive Deals</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Discover the hottest discounts on premium Indian Nari App styles. Grab them before they're gone!
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Finding deals...</div>
      ) : (
        <div className="grid md:grid-cols-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
          {products.map((product) => (
             <div key={product.id} style={{ position: 'relative' }}>
               {/* Deal Badge Overlay */}
               <div style={{ position: 'absolute', top: '-10px', left: '-10px', background: 'var(--accent)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', zIndex: 10, fontWeight: 700, boxShadow: '0 4px 12px rgba(255, 62, 165, 0.4)', transform: 'rotate(-5deg)' }}>
                 20% OFF!
               </div>
               <ProductCard product={product} />
             </div>
          ))}
        </div>
      )}
    </div>
  );
}
