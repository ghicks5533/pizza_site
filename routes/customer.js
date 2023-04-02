const express = require('express');

const router = express.Router();

// UnComment this code when ready to connect to the Database
const sqlite3 = require('sqlite3').verbose();
const sqlite = require('sqlite');

async function openDB() {
  return sqlite.open({
    filename: './pizza.db',
    driver: sqlite3.Database,
  });
}

router.get('/register', async (req, res) => {
  const db = await openDB();
  const data = await db.all(
    'SELECT name, username, email, password FROM customers'
  );
  await db.close();
  res.render('register', { data });
});

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/register', async (req, res) => {
  const { name, username, email, password, confirmPassword } = req.body;
  const db = await openDB();

  const existingUser = await db.get(
    'SELECT * FROM customers WHERE username = ? OR email = ?',
    [username, email]
  );

  if (existingUser) {
    await db.close();
    return res.render('register', {
      error: 'Username or email already exists.',
    });
  }

  if (password !== confirmPassword) {
    await db.close();
    return res.render('register', { error: 'Passwords do not match.' });
  }

  const query =
    'INSERT INTO customers (name, username, email, password) VALUES (?, ?, ?, ?)';
  await db.run(query, [name, username, email, password]);
  await db.close();

  return res.redirect('/customer/login');
});

module.exports = router;
