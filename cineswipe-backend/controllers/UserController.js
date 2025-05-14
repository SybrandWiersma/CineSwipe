const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Hello from user controller!');
});

module.exports = router;