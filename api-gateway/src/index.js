const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(morgan('dev')); // Logging

// Service URLs (could be placed in .env)
const services = {
  userService: process.env.USER_SERVICE_URL || 'http://localhost:3001',
  productService: process.env.PRODUCT_SERVICE_URL || 'http://localhost:3002',
  cartService: process.env.CART_SERVICE_URL || 'http://localhost:3003',
  orderService: process.env.ORDER_SERVICE_URL || 'http://localhost:3004'
};

// Route definitions and Proxies
app.use('/api/users', createProxyMiddleware({
  target: services.userService,
  changeOrigin: true,
  pathRewrite: { '^/api/users': '' },
}));

app.use('/api/products', createProxyMiddleware({
  target: services.productService,
  changeOrigin: true,
  pathRewrite: { '^/api/products': '' },
}));

app.use('/api/cart', createProxyMiddleware({
  target: services.cartService,
  changeOrigin: true,
  pathRewrite: { '^/api/cart': '' },
}));

app.use('/api/orders', createProxyMiddleware({
  target: services.orderService,
  changeOrigin: true,
  pathRewrite: { '^/api/orders': '' },
}));

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'API Gateway', timestamp: new Date() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 API Gateway is running on port ${PORT}`);
});
