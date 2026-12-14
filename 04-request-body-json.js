/**
 * 04-request-body-json.js
 * Concepts: Parsing JSON body using express.json() & Input Validation
 */
const express = require('express');

const app = express();
const PORT = 3003;

// CRITICAL MIDDLEWARE: Parses incoming requests with JSON payloads (req.body)
app.use(express.json());

const users = [];

// POST /users - Accepts JSON body: { "username": "alex", "email": "alex@dev.com", "age": 25 }
app.post('/users', (req, res) => {
  const { username, email, age } = req.body;

  // Basic Input Validation
  if (!username || !email) {
    return res.status(400).json({
      success: false,
      error: 'BAD_REQUEST',
      message: 'Username and email are required fields!'
    });
  }

  const newUser = {
    id: users.length + 1,
    username,
    email,
    age: age || null,
    createdAt: new Date()
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'User registered successfully!',
    data: newUser
  });
});

app.get('/users', (req, res) => {
  res.json({ success: true, total: users.length, data: users });
});

app.listen(PORT, () => {
  console.log(`Program 4 running at http://localhost:${PORT}`);
});
