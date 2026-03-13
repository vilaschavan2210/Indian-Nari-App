"use client";

import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/api';

export default function AddToCartButton({ product }: { product: Product }) {
  const { dispatch } = useCart();
  
  return (
    <button 
      className="btn btn-primary" 
      style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
      onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
    >
      Add to Shopping Cart
    </button>
  );
}
