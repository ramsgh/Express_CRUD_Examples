/**
 * 02-http-methods-crud.js
 * Concepts: HTTP Methods - GET, POST, PUT, DELETE
 */
const express = require('express');

const app = express();
const PORT = 3001;

// Parse incoming JSON body
app.use(express.json());

// In-memory data store
let items = [
  { id: 1, name: 'Item One' },
  { id: 2, name: 'Item Two' }
];

//http://localhost:3001/items - GET
// 1. GET - Retrieve all items
app.get('/items', (req, res) => {
  res.json({ success: true, count: items.length, data: items });
});


//http://localhost:3001/items - POST
// 2. POST - Create a new item
app.post('/items', (req, res) => {
  const newItem = { id: items.length + 1, name: req.body.name || 'New Item' };
  items.push(newItem);
  res.status(201).json({ success: true, message: 'Item created', data: newItem });
});

//http://localhost:3001/items/:id - PUT
// 3. PUT - Update an existing item
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }
  item.name = req.body.name || item.name;
  res.json({ success: true, message: 'Item updated', data: item });
});

//http://localhost:3001/items/:id - DELETE
// 4. DELETE - Remove an item
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = items.length;
  items = items.filter(i => i.id !== id);
  if (items.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Item not found' });
  }
  res.json({ success: true, message: `Item #${id} deleted successfully` });
});

app.listen(PORT, () => {
  console.log(`Program 2 running at http://localhost:${PORT}`);
});
