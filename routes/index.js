const express = require('express');

// const sqlite3 = require('sqlite3').verbose();

// const db = new sqlite3.Database('./pizza.db', (err) => {
//   if (err) {
//     console.error(err.message);
//   }
// });

const router = express.Router();

/* GET home page. */
router.get('/', (req, res) => {
  res.render('index', { title: 'Express' });
});

module.exports = router;
