const express = require('express');

const router = express.Router();

// UnComment this code when ready to connect to the Database
const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./pizza.db');

/* GET home page. */
router.get('/', (req, res) => {
  if (req.session.user) {
    res.render('index', { user: req.session.user });
  } else {
    res.render('index');
  }
});

router.get('/products', async (req, res) => {
  if (!req.session.user) {
    res.render('login');
  } else {
    db.all('SELECT * FROM products', (err, products) => {
      if (err) {
        console.error(err.message);
      }
      const prod = {};
      products.forEach((product) => {
        prod[product.category] = prod[product.category] || [];
        prod[product.category].push(product);
      });
      res.render('products', { user: req.session.user, products: prod });
    });
  }
});

module.exports = router;
