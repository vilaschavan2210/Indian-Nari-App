const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const { Kafka } = require('kafkajs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3004;

app.use(cors());
app.use(express.json());

// Database connection
const pool = new Pool({
  user: process.env.DB_USER || 'user',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'shopping_db',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

pool.connect()
  .then(() => console.log('✅ Order Service connected to PostgreSQL'))
  .catch(err => console.error('❌ DB Connection error', err));

// Kafka Setup (Producer)
const kafka = new Kafka({
  clientId: 'order-service',
  brokers: [process.env.KAFKA_BROKER || 'localhost:29092']
});

const producer = kafka.producer();

async function connectKafka() {
  await producer.connect();
  console.log('✅ Order Service connected to Kafka Producer');
}
// We don't await this immediately so the server starts even if Kafka is down
connectKafka().catch(console.error);

// Routes
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Order Service' });
});

// Checkout Endpoint -> Emits Event
app.post('/checkout', async (req, res) => {
  const { userId, items, total } = req.body;
  
  if (!userId || !items || !total) {
    return res.status(400).json({ error: 'Missing order details' });
  }

  // 1. Simulate saving to PostgreSQL Order DB
  const orderId = `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
  console.log(`[Order DB] Saved Order ${orderId} for User ${userId}`);

  // 2. Emit Event to Kafka
  const eventPayload = {
    eventType: 'OrderCreated',
    orderId,
    userId,
    items,
    totalAmount: total,
    timestamp: new Date().toISOString()
  };

  try {
    await producer.send({
      topic: 'orders',
      messages: [
        { key: orderId, value: JSON.stringify(eventPayload) },
      ],
    });
    console.log(`📡 [Kafka] Emitted OrderCreated event for ${orderId}`);
    
    res.status(201).json({ 
      message: 'Order created and payment event emitted', 
      orderId 
    });
  } catch (error) {
    console.error('Failed to emit kafka event (Offline Mode):', error.message);
    res.status(201).json({ 
      message: 'Order created (Kafka offline)', 
      orderId 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Order Service running on port ${PORT}`);
});
