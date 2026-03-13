export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  rating: number;
  reviews: number;
}

const API_BASE_URL = 'http://127.0.0.1:3000/api';

export const getProducts = async (): Promise<Product[]> => {
  try {
    // Next.js `fetch` behaves like native fetch but can cache.
    // For a real catalog, we might cache for 1 hour. We use cache: 'no-store' during dev.
    const res = await fetch(`${API_BASE_URL}/products`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch products');
    const data = await res.json();
    return data.products || [];
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const getProductById = async (id: string): Promise<Product | null> => {
  try {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, { cache: 'no-store' });
    if (res.status === 404) return null; // Return null gracefully for non-existent items
    if (!res.ok) throw new Error('Failed to fetch product');
    const data = await res.json();
    return data.product || null;
  } catch (error) {
    console.warn(`Warning: Could not fetch product ${id}`, error);
    return null;
  }
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  const products = await getProducts();
  return products.slice(0, 4);
};

export const checkoutOrders = async (userId: string, items: any[], total: number) => {
  const res = await fetch(`${API_BASE_URL}/orders/checkout`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, items, total })
  });
  
  if (!res.ok) throw new Error('Checkout failed');
  return await res.json();
};
