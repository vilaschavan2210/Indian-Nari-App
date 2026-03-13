import { getProductById } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem', minHeight: '80vh' }}>
      
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem', color: 'var(--text-muted)' }}>
        <Link href="/" className="nav-link">Home</Link>
        <span>/</span>
        <Link href="/products" className="nav-link">Products</Link>
        <span>/</span>
        <span style={{ color: 'var(--foreground)' }}>{product.category}</span>
      </nav>

      <div className="grid md:grid-cols-2" style={{ gap: '4rem' }}>
        
        {/* Left: Image Gallery (Simplified to single image for mock) */}
        <div className="glass-panel" style={{ position: 'relative', width: '100%', aspectRatio: '1/1', overflow: 'hidden' }}>
          <Image 
            src={product.imageUrl} 
            alt={product.name}
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>

        {/* Right: Product Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {product.category}
            </span>
            <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>{product.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>
                ⭐ {product.rating}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                {product.reviews} authentic reviews
              </span>
            </div>
          </div>

          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>
            ${product.price.toFixed(2)}
          </div>

          <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: 'var(--text-muted)' }}>
             {product.description}
          </p>
          
          <hr style={{ borderColor: 'var(--card-border)', borderStyle: 'solid', borderWidth: '1px 0 0 0', margin: '1rem 0' }} />
          
          {/* We do not use onClick here directly because it's a Server Component by default in App Router, 
              we need a separate client component for the Add to Cart button to access Context. */}
          <AddToCartButton product={product} />

          <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <li style={{ display: 'flex', gap: '0.5rem' }}>✅ <span>Free shipping over $50</span></li>
            <li style={{ display: 'flex', gap: '0.5rem' }}>✅ <span>30-day money-back guarantee</span></li>
            <li style={{ display: 'flex', gap: '0.5rem' }}>✅ <span>24/7 Premium customer support</span></li>
          </ul>

        </div>
      </div>
    </div>
  );
}

// Client Component extracted for Context access
import AddToCartButton from './AddToCartButton';
