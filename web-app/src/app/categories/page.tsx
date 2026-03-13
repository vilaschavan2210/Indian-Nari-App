"use client";

import { useState, useEffect } from 'react';
import { getProducts, Product } from '@/lib/api';
import Link from 'next/link';
import Image from 'next/image';

export default function CategoriesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    }
    fetchCategories();
  }, []);

  if (loading) {
    return <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '80vh' }}>Loading Categories...</div>;
  }

  // Extract unique categories and grab the first product image for the category thumbnail
  const categoriesMap = new Map<string, string>();
  products.forEach(p => {
    if (!categoriesMap.has(p.category)) {
      categoriesMap.set(p.category, p.imageUrl);
    }
  });

  const categories = Array.from(categoriesMap.entries());

  return (
    <div className="container" style={{ padding: '4rem 2rem', minHeight: '80vh' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Shop by Category</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Find exactly what you're looking for.</p>
      </div>

      <div className="grid md:grid-cols-3" style={{ gap: '2rem' }}>
        {categories.map(([category, imageUrl]) => (
          <Link href="/products" key={category} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="glass-panel" style={{ overflow: 'hidden', height: '300px', display: 'flex', flexDirection: 'column', position: 'relative', transition: 'transform 0.3s ease' }}
                 onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                 onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <Image src={imageUrl} alt={category} fill style={{ objectFit: 'cover', opacity: 0.6 }} />
              </div>
              <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(2px)' }}>
                <h2 style={{ fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
                  {category}
                </h2>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
