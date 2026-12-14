/**
 * 03-route-and-query-parameters.js
 * Concepts: Route Parameters (:id, :category) and Query Parameters (?key=value)
 */
const express = require('express');

const app = express();
const PORT = 3002;

const products = [
  { id: 101, name: 'Wireless Mouse', category: 'electronics', price: 29.99 },
  { id: 102, name: 'Mechanical Keyboard', category: 'electronics', price: 89.99 },
  { id: 103, name: 'Clean Code Book', category: 'books', price: 34.50 },
  { id: 104, name: 'Coffee Mug', category: 'home', price: 12.00 }
];

// 1. ROUTE PARAMETER: /products/:id
app.get('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ success: false, message: `Product #${productId} not found` });
  }

  res.json({ success: true, data: product });
});

// 2. MULTIPLE ROUTE PARAMETERS: /category/:categoryName/product/:id
app.get('/category/:categoryName/product/:id', (req, res) => {
  const { categoryName, id } = req.params;
  res.json({
    message: 'Route parameters extracted',
    category: categoryName,
    productId: id
  });
});

// 3. QUERY PARAMETERS: /search?category=electronics&maxPrice=50
app.get('/search', (req, res) => {
  const { category, maxPrice } = req.query; // req.query contains URL parameters

  let filtered = [...products];

  if (category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (maxPrice) {
    filtered = filtered.filter(p => p.price <= parseFloat(maxPrice));
  }

  res.json({
    success: true,
    queryReceived: req.query,
    resultsCount: filtered.length,
    data: filtered
  });
});

app.listen(PORT, () => {
  console.log(`Program 3 running at http://localhost:${PORT}`);
});
