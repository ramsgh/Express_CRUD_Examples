/**
 * 05-response-methods-status-codes.js
 * Concepts: Express Response Methods (res.json, res.send, res.status, res.redirect, res.sendStatus)
 */
const express = require('express');

const app = express();
const PORT = 3004;

// 1. res.json() - Sends JSON response (Sets Content-Type: application/json)
app.get('/api/json', (req, res) => {
  res.status(200).json({ message: 'JSON response method', timestamp: Date.now() });
});

// 2. res.send() - Sends HTML, String, or Buffer
app.get('/api/html', (req, res) => {
  res.status(200).send('<h2>HTML response sent via res.send()</h2>');
});

// 3. res.status() - Chaining status codes before sending response
app.get('/api/created', (req, res) => {
  res.status(201).json({ success: true, message: 'Resource Created (201)' });
});

app.get('/api/unauthorized', (req, res) => {
  res.status(401).json({ success: false, error: 'Unauthorized Access (401)' });
});

// 4. res.sendStatus() - Sends HTTP status code with default status text
app.get('/api/nocontent', (req, res) => {
  res.sendStatus(204); // 204 No Content
});

// 5. res.redirect() - Redirects browser/client to another URL
app.get('/old-route', (req, res) => {
  res.redirect('/new-route');
});

app.get('/new-route', (req, res) => {
  res.send('You were redirected to the new route!');
});

app.listen(PORT, () => {
  console.log(`Program 5 running at http://localhost:${PORT}`);
});
