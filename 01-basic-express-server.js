/**
 * 01-basic-express-server.js
 * Concepts: Express installation, server creation, app.listen(), res.send()
 */
const express = require('express');

// Initialize Express application
const app = express();
const PORT = 3000;

//http://localhost:3000/
// Root Route: GET /
app.get('/', (req, res) => {
  res.send('<h1>🚀 Welcome to Express.js!</h1><p>Server is running smoothly.</p>');
});

//http://localhost:3000/health
// Health check endpoint
app.get('/health', (req, res) => {
  res.send({ status: 'OK', uptime: process.uptime() });
});

app.get('/about', (req, res) => {
  res.send('<h1>About This Server</h1><p>This is a basic Express server example.</p>');
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`✅ Express Server running at http://localhost:${PORT}`);
});
