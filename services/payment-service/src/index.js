const express = require('express');
const { Kafka } = require('kafkajs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3005;

// Kafka Setup (Consumer)
const kafka = new Kafka({
  clientId: 'payment-service',
  brokers: [process.env.KAFKA_BROKER || 'localhost:29092']
});

const consumer = kafka.consumer({ groupId: 'payment-group' });

async function connectKafka() {
  await consumer.connect();
  console.log('✅ Payment Service connected to Kafka Consumer');
  
  await consumer.subscribe({ topic: 'orders', fromBeginning: true });
  
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const payload = JSON.parse(message.value.toString());
      
      console.log(`\n📨 [Kafka] Received event on topic [${topic}]:`);
      console.log(`- Event Type: ${payload.eventType}`);
      console.log(`- Order ID: ${payload.orderId}`);
      console.log(`- Total Amount: $${payload.totalAmount}`);
      
      if (payload.eventType === 'OrderCreated') {
        processPayment(payload);
      }
    },
  });
}

function processPayment(orderPayload) {
  console.log(`💸 Simulating processing payment for user ${orderPayload.userId}...`);
  // Simulate API call to Stripe/PayPal
  setTimeout(() => {
    console.log(`✅ Event-Driven Action Complete: Payment successful for Order ${orderPayload.orderId}\n`);
    // NOTE: In a real system, the Payment Service would now emit a "PaymentSuccessful" 
    // event back to Kafka so that the Inventory Service could reserve stock.
  }, 2000);
}

// We don't await immediately so health routes work even if Kafka is down
connectKafka().catch(console.error);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'Payment Service' });
});

app.listen(PORT, () => {
  console.log(`🚀 Payment Service running on port ${PORT}`);
});
