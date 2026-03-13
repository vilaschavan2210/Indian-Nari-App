"use client";
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

import { checkoutOrders } from '@/lib/api';

export default function CartPage() {
  const { state, dispatch } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  const taxRate = 0.08;
  const simulatedTax = state.totalPrice * taxRate;
  const simulatedShipping = state.totalItems > 0 && state.totalPrice < 50 ? 5.99 : 0;
  const orderTotal = state.totalPrice + simulatedTax + simulatedShipping;

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      // In a real app we'd have auth, hardcoding user ID
      const userId = 'USR-900'; 
      const response = await checkoutOrders(userId, state.items, orderTotal);
      console.log('Checkout backend response:', response);
      alert('Order Placed! Check the node terminal for the Kafka event!');
      
      // Clear cart
      dispatch({ type: 'CLEAR_CART' });
    } catch (err) {
      alert('Checkout failed! Is the backend running?');
    } finally {
      setIsCheckingOut(false);
    }
  };

  // ... rest of the empty cart logic
  if (state.items.length === 0) {
    return (
      <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center', minHeight: '80vh' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Your cart is empty</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link href="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 2rem', minHeight: '80vh' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Shopping Cart ({state.totalItems})</h1>

      <div className="grid md:grid-cols-3" style={{ gap: '2rem', alignItems: 'start' }}>
        
        {/* Left: Cart Items */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {state.items.map(item => (
            <div key={item.id} className="glass-panel" style={{ display: 'flex', gap: '1.5rem', padding: '1.5rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '100px', height: '100px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                <Image src={item.imageUrl} alt={item.name} fill style={{ objectFit: 'cover' }} />
              </div>
              
              <div style={{ flexGrow: 1 }}>
                <Link href={`/products/${item.id}`} style={{ fontWeight: 600, fontSize: '1.1rem', display: 'block', marginBottom: '0.25rem' }}>
                  {item.name}
                </Link>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  ${item.price.toFixed(2)} each
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {/* Quantity Controls */}
                  <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', overflow: 'hidden' }}>
                    <button 
                      onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity - 1 }})}
                      style={{ background: 'transparent', border: 'none', color: 'white', padding: '0.5rem 0.75rem', cursor: 'pointer' }}
                    >-</button>
                    <span style={{ padding: '0 0.5rem' }}>{item.quantity}</span>
                    <button 
                      onClick={() => dispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, quantity: item.quantity + 1 }})}
                      style={{ background: 'transparent', border: 'none', color: 'white', padding: '0.5rem 0.75rem', cursor: 'pointer' }}
                    >+</button>
                  </div>
                  
                  {/* Remove feature */}
                  <button 
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                    style={{ background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '0.875rem', textDecoration: 'underline' }}
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Right: Order Summary Details */}
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'sticky', top: '100px' }}>
          <h2 style={{ fontSize: '1.5rem' }}>Order Summary</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
              <span>${state.totalPrice.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Estimated Tax</span>
              <span>${simulatedTax.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
              <span>{simulatedShipping === 0 ? 'Free' : `$${simulatedShipping.toFixed(2)}`}</span>
            </div>
          </div>
          
          <hr style={{ borderColor: 'var(--card-border)', borderStyle: 'solid', borderWidth: '1px 0 0 0' }} />
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 700 }}>
            <span>Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>

          <button 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem', opacity: isCheckingOut ? 0.7 : 1 }} 
            onClick={handleCheckout}
            disabled={isCheckingOut}
          >
            {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
          </button>
        </div>

      </div>
    </div>
  );
}
