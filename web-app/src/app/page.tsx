import { getFeaturedProducts } from '@/lib/api';
import ProductCard from './components/ProductCard';
import Link from 'next/link';

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        minHeight: '80vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '4rem 0'
      }}>
        {/* Abstract Background Elements */}
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '400px', height: '400px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.3, zIndex: -1, borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '300px', height: '300px', background: 'var(--accent)', filter: 'blur(150px)', opacity: 0.2, zIndex: -1, borderRadius: '50%' }} />

        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '2rem' }}>
          <div className="glass" style={{ padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.875rem', fontWeight: 500, color: 'var(--primary)' }} >
            ✨ The Future of E-Commerce
          </div>
          
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, maxWidth: '800px', zIndex: 1 }} className="animate-fade-in">
            Welcome to <span className="text-gradient">Indian Nari</span> App.
          </h1>
          
          <p style={{ fontSize: '1.25rem', maxWidth: '600px', zIndex: 1 }} className="animate-fade-in animate-delay-1">
            Experience lightning fast shopping powered by a robust microservices architecture and modern glassmorphism design.
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', zIndex: 1 }} className="animate-fade-in animate-delay-2">
            <Link href="/products" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Shop Now
            </Link>
            <Link href="/features" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container" style={{ padding: '4rem 2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Trending Now</h2>
            <p>Hand-picked premium selections</p>
          </div>
          <Link href="/products" style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            View all →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 md:grid-cols-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
