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

/* GET home page. */
router.get('/', (req, res) => {
  if (req.session.user) {
    res.render('index', { user: req.session.user });
  } else {
    res.render('index');
  }
});

router.get('/products', async (req, res) => {
  const db = await openDB();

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

router.post('/api/cart', async (req, res) => {
  const db = await openDB();
  const { productId, quantity } = req.body;
  const product = await db.get(
    'SELECT * FROM products WHERE id = ?',
    productId
  );
  const item = {
    cart_id: req.session.nextCartId,
    product_id: productId,
    name: product.name,
    quantity,
  };
  req.session.cart.push(item);
  req.session.cartCount += quantity;
  req.session.nextCartId += 1;
  res.json({ cartCount: req.session.cartCount, cart: req.session.cart });
});

module.exports = router;
