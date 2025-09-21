// routes/home.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  // Respond with plain text; change to render templates or JSON as needed
  res.type('text/plain').send('Welcome to our site');
});

module.exports = router;
