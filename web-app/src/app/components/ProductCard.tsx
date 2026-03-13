"use client";

import { Product } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart();
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to the product page when clicking "Add"
    dispatch({ type: 'ADD_ITEM', payload: product });
  }

  return (
    <Link href={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s ease', height: '100%' }} 
           onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
           onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
        
        {/* Image Container */}
        <div style={{ position: 'relative', width: '100%', aspectRatio: '4/3', overflow: 'hidden' }}>
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
            className="product-image"
          />
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem', fontWeight: 600 }}>
            ⭐ {product.rating} ({product.reviews})
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)', fontWeight: 600 }}>
              {product.category}
            </span>
            <h3 style={{ fontSize: '1.1rem', marginTop: '0.25rem', marginBottom: '0.5rem', lineHeight: 1.4 }}>
              {product.name}
            </h3>
            <p style={{ fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {product.description}
            </p>
          </div>
          
          <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              ${product.price.toFixed(2)}
            </span>
            <button 
              className="btn btn-primary" 
              style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
              onClick={handleAddToCart}
            >
              Add +
            </button>
          </div>
        </div>
        
        {/* Global CSS for hovering effect over image */}
        <style>{`
          .glass-panel:hover .product-image {
            transform: scale(1.05);
          }
        `}</style>
      </div>
    </Link>
  );
}
