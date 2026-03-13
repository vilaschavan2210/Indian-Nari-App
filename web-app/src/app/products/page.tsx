"use client";

import { useState, useEffect } from 'react';
import { getProducts, Product } from '@/lib/api';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts();
      setProducts(data);
      setLoading(false);
    }
    loadProducts();
  }, []);

  // Extract unique categories from data
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container" style={{ padding: '4rem 2rem', minHeight: '80vh' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>All Products</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px' }}>
          Browse our complete catalog of premium storefront items. Use the filters below to find exactly what you need.
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem', alignItems: 'center' }}>
        
        {/* Search Input */}
        <div style={{ flexGrow: 1, minWidth: '250px', position: 'relative' }}>
          <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
          <input 
            type="text" 
            placeholder="Search products, descriptions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '8px', 
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--card-border)', 
              color: 'white', fontSize: '1rem', outline: 'none' 
            }}
          />
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: '0.5rem 1.25rem',
                borderRadius: '999px',
                border: `1px solid ${selectedCategory === category ? 'var(--primary)' : 'var(--card-border)'}`,
                background: selectedCategory === category ? 'var(--primary-glow)' : 'transparent',
                color: 'white',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s'
              }}
            >
              {category}
            </button>
          ))}
        </div>

      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading products...</div>
      ) : (
        /* Product Grid */
        filteredProducts.length > 0 ? (
          <div className="grid md:grid-cols-3 md:grid-cols-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '1rem' }}>😕</span>
            <h2>No products found</h2>
            <p>Try adjusting your search or filters.</p>
            <button 
              className="btn btn-secondary" 
              style={{ marginTop: '1.5rem' }}
              onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}
            >
              Clear Filters
            </button>
          </div>
        )
      )}

    </div>
  );
}
