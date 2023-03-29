const express = require('express');

const router = express.Router();

// UnComment this code when ready to connect to the Database
// const sqlite3 = require('sqlite3').verbose();
// const sqlite = require('sqlite');

// async function openDB() {
//   return sqlite.open({
//     filename: './pizza.db',
//     driver: sqlite3.Database,
//   });
// }

/* GET home page. */
router.get('/', (req, res) => {
  res.render('index', { title: 'Pizza Fresh' });
});

router.get('/register', (req, res) => {
  res.render('register');
});

module.exports = router;
