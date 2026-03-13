const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// Database connection
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/shopping_products';
mongoose.connect(mongoUri)
  .then(() => console.log('✅ Connected to MongoDB Database'))
  .catch(err => console.error('❌ MongoDB Connection error:', err));

// In-Memory Seed Data (until MongoDB is active)
const products = [
  // Clothes
  { id: '101', name: 'Elegant Anarkali Suit Set', price: 89.99, description: 'A beautifully embroidered Anarkali suit perfect for festive occasions. Features intricate zari work and a matching dupatta.', category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800', rating: 4.8, reviews: 342 },
  { id: '102', name: 'Classic Banarasi Silk Saree', price: 149.00, description: 'Handwoven Banarasi silk saree with a rich zari border and pallu. A timeless piece for any traditional wardrobe.', category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1583391733958-d25e07fac04f?auto=format&fit=crop&q=80&w=800', rating: 4.9, reviews: 512 },
  { id: '103', name: 'Floral Print Cotton Kurti', price: 34.99, description: 'Comfortable and breezy cotton kurti with vibrant floral prints. Perfect for daily wear or casual outings.', category: 'Apparel', imageUrl: 'https://images.unsplash.com/photo-1604904612715-47bf9d9bc670?auto=format&fit=crop&q=80&w=800', rating: 4.6, reviews: 890 },
  
  // Innerwear
  { id: '201', name: 'Seamless Comfort Push-Up Bra', price: 29.99, description: 'Ultra-soft seamless push-up bra providing all-day comfort and perfect support without wiring.', category: 'Innerwear', imageUrl: 'https://images.unsplash.com/photo-1596766795493-27c52f559bc8?auto=format&fit=crop&q=80&w=800', rating: 4.7, reviews: 1120 },
  { id: '202', name: 'Premium Silk Sleepwear Set', price: 54.00, description: 'Luxurious two-piece silk sleepwear set featuring a camisole and matching shorts with delicate lace trim.', category: 'Innerwear', imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800', rating: 4.9, reviews: 430 },
  
  // Makeup
  { id: '301', name: 'Matte Liquid Lipstick Set', price: 45.00, description: 'A set of 3 highly pigmented, long-lasting matte liquid lipsticks in vibrant festive shades.', category: 'Makeup', imageUrl: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800', rating: 4.8, reviews: 654 },
  { id: '302', name: 'Flawless Finish Foundation', price: 39.99, description: 'Lightweight, buildable foundation that perfectly matches Indian skin tones. Provides a matte, radiant finish.', category: 'Makeup', imageUrl: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=800', rating: 4.7, reviews: 890 },
  { id: '303', name: '24-Color Eyeshadow Palette', price: 59.00, description: 'Create endless looks with this versatile eyeshadow palette featuring a mix of warm mattes and dazzling shimmers.', category: 'Makeup', imageUrl: 'https://images.unsplash.com/photo-1512496115851-a408707850a5?auto=format&fit=crop&q=80&w=800', rating: 4.9, reviews: 312 },
];

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Product Service' });
});

app.get('/', (req, res) => {
  res.json({ products });
});

app.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (product) {
    res.json({ product });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Product Service running on port ${PORT}`);
});
