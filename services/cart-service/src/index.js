const express = require('express');
const cors = require('cors');
const { createClient } = require('redis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

// Redis Connection
const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', err => console.error('❌ Redis Client Error', err));

async function connectRedis() {
  await redisClient.connect();
  console.log('✅ Connected to Redis (Cart Caching)');
}

connectRedis().catch(console.error);

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Cart Service' });
});

// Mock Cart endpoints
app.post('/:userId', async (req, res) => {
  const { userId } = req.params;
  const { cart } = req.body;
  
  try {
    // Expiration set to 24 hours for transient cart state
    await redisClient.setEx(`cart:${userId}`, 86400, JSON.stringify(cart));
    res.json({ message: 'Cart updated successfully', cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  
  try {
    const cartStr = await redisClient.get(`cart:${userId}`);
    res.json({ cart: cartStr ? JSON.parse(cartStr) : [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Cart Service running on port ${PORT}`);
});
