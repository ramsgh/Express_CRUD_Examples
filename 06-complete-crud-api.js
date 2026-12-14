/**
 * 06-complete-crud-api.js
 * Day 30 Submission Deliverable: Complete RESTful CRUD Express Server (6 Routes)
 * Resource: Books Catalog
 * 
 * Routes:
 * 1. GET    /api/v1/books          - Get all books
 * 2. GET    /api/v1/books/:id      - Get single book by ID
 * 3. GET    /api/v1/books/search   - Filter books by title query (?title=)
 * 4. POST   /api/v1/books          - Create a new book
 * 5. PUT    /api/v1/books/:id      - Update book details
 * 6. DELETE /api/v1/books/:id      - Delete a book
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// In-Memory Database Seed
let books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', price: 29.99, genre: 'Software' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', price: 34.50, genre: 'Software' },
  { id: 3, title: 'Design Patterns', author: 'Erich Gamma', price: 42.00, genre: 'Architecture' }
];

// ROUTE 1: GET ALL BOOKS
app.get('/api/v1/books', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Books fetched successfully',
    total: books.length,
    data: books
  });
});

// ROUTE 2: SEARCH BOOKS BY QUERY PARAMS (?title=clean)
app.get('/api/v1/books/search', (req, res) => {
  const { title } = req.query;

  if (!title) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a search title parameter, e.g., ?title=clean'
    });
  }

  const matches = books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));

  res.status(200).json({
    success: true,
    count: matches.length,
    data: matches
  });
});

// ROUTE 3: GET SINGLE BOOK BY ID
app.get('/api/v1/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      error: 'NOT_FOUND',
      message: `Book with ID ${bookId} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: book
  });
});

// ROUTE 4: CREATE NEW BOOK
app.post('/api/v1/books', (req, res) => {
  const { title, author, price, genre } = req.body;

  if (!title || !author || !price) {
    return res.status(400).json({
      success: false,
      error: 'VALIDATION_ERROR',
      message: 'Title, author, and price are required!'
    });
  }

  const newBook = {
    id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
    title,
    author,
    price: parseFloat(price),
    genre: genre || 'General'
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book created successfully',
    data: newBook
  });
});

// ROUTE 5: UPDATE BOOK BY ID
app.put('/api/v1/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  const { title, author, price, genre } = req.body;

  if (title) book.title = title;
  if (author) book.author = author;
  if (price !== undefined) book.price = parseFloat(price);
  if (genre) book.genre = genre;

  res.status(200).json({
    success: true,
    message: `Book #${bookId} updated successfully`,
    data: book
  });
});

// ROUTE 6: DELETE BOOK BY ID
app.delete('/api/v1/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${bookId} not found`
    });
  }

  const deletedBook = books.splice(bookIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: `Book '${deletedBook.title}' deleted successfully`,
    deletedId: bookId
  });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`🚀 Day 30 Complete CRUD API listening on http://localhost:${PORT}`);
});
