const express = require('express');

const router = express.Router();

const sqlite3 = require('sqlite3').verbose();
const sqlite = require('sqlite');

async function openDB() {
  return sqlite.open({
    filename: './pizza.db',
    driver: sqlite3.Database,
  });
}

router.get('/', (req, res) => {
  res.render('cart', {
    user: req.session.user,
    cart: req.session.cart,
    cartCount: req.session.cartCount,
  });
});

router.post('/submit', async (req, res) => {
  const db = await openDB();

  const orderQuery =
    'INSERT INTO orders (customer_id, created_at) VALUES ($1, datetime("now")) RETURNING id';
  const orderParameters = [req.session.user.id];
  const orderResult = await db.get(orderQuery, orderParameters);
  const orderId = orderResult.id;

  req.session.cart.forEach(async (product) => {
    const productQuery =
      'INSERT INTO order_lines (order_id, product_id, quantity) VALUES ($1, $2, $3)';
    const productParameters = [orderId, product.product_id, product.quantity];
    await db.run(productQuery, productParameters);

    product.customizations.forEach(async (customization) => {
      if (product.product_id === 2) {
        const customQuery =
          'INSERT INTO order_line_customizations (order_line_id, customization_id) VALUES ($1, $2)';
        const customParameters = [orderId, customization.id];
        await db.run(customQuery, customParameters);
      }
    });
  });

  req.session.cart = [];
  req.session.cartCount = 0;
  return res.status(200).json({ cartCount: req.session.cartCount });
});

module.exports = router;
