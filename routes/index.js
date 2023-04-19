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

// eslint-disable-next-line consistent-return
router.post('/api/cart', async (req, res) => {
  const { productId, quantity } = req.body;
  const product = await db.get(
    'SELECT * FROM products WHERE id = ?',
    productId
  );

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const item = {
    cart_id: req.session.nextCartId,
    product_id: productId,
    name: product.name,
    quantity,
  };
  req.session.cart.push(item);
  req.session.cartCount += quantity;
  req.session.nextCartId += 1;
  return res
    .status(201)
    .json({ cartCount: req.session.cartCount, cart: req.session.cart });
});

module.exports = router;
