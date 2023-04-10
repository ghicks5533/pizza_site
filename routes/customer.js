const express = require('express');

const router = express.Router();

// UnComment this code when ready to connect to the Database
const sqlite3 = require('sqlite3').verbose();
const sqlite = require('sqlite');

const customerController = require('../controllers/customerController');

async function openDB() {
  return sqlite.open({
    filename: './pizza.db',
    driver: sqlite3.Database,
  });
}

router.get('/register', (req, res) => {
  res.render('register');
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

router.get('/login', (req, res) => {
  res.render('login');
});

router.post('/login', async (req, res) => {
  const db = await openDB();

  const selectQuery = 'SELECT * FROM customers WHERE username = $1';
  const data = await db.all(selectQuery, [req.body.username]);

  if (data.length === 1) {
    const auth = await (req.body.password === data[0].password);

    if (auth) {
      req.session.user = {
        id: data[0].id,
        name: data[0].name,
        username: data[0].username,
        email: data[0].email,
      };
      req.session.save(() => res.redirect('/'));
    } else {
      res.render('login', { error: 'Incorrect username/password' });
    }
  } else {
    res.render('login', { error: 'Incorrect username/password' });
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

router.get(
  '/products',
  customerController.ensureAuthenticated,
  customerController.getProducts
);

module.exports = router;
