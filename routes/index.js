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
    res.render('index', {
      user: req.session.user,
      count: req.session.cartCount,
    });
  } else {
    res.render('index');
  }
});

router.get('/products', async (req, res) => {
  try {
    const db = await openDB();

    if (!req.session.user) {
      res.render('login');
    } else {
      const custom = await db.all('SELECT * FROM customizations');
      const products = await db.all('SELECT * FROM products');
      const prod = {};

      products.forEach((product) => {
        prod[product.category] = prod[product.category] || [];
        if (product.category === 'BYO') {
          // eslint-disable-next-line no-param-reassign
          product.customizations = custom;
        }
        prod[product.category].push(product);
      });

      res.render('products', {
        count: req.session.cartCount,
        user: req.session.user,
        products: prod,
      });
    }
  } catch (err) {
    console.error(err.message);
  }
});

// eslint-disable-next-line consistent-return
router.post('/api/cart', async (req, res) => {
  try {
    const db = await openDB();

    const product = await db.get(
      'SELECT name FROM products WHERE id = ?',
      req.body.product_id
    );

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // eslint-disable-next-line radix
    const customizationsIds = req.body.customizations.map((id) => parseInt(id));

    const customizations = await db.all(
      `SELECT id, name FROM customizations WHERE id IN (${customizationsIds
        .map(() => '?')
        .join(',')})`,
      customizationsIds
    );

    if (
      !customizations ||
      customizations.length !== req.body.customizations.length
    ) {
      return res.status(404).json({ error: 'Customizations not found' });
    }

    const item = {
      cart_id: req.session.nextCartId,
      product_id: req.body.product_id,
      name: product.name,
      quantity: req.body.quantity,
      customizations: customizations.map((c) => ({ id: c.id, name: c.name })),
    };
    req.session.cart.push(item);
    req.session.cartCount += req.body.quantity;
    req.session.nextCartId += 1;
    return res
      .status(201)
      .json({ cartCount: req.session.cartCount, cart: req.session.cart });
  } catch (err) {
    console.error(err.message);
  }
});

router.put('/api/cart/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const cartId = parseInt(id, 10);
    const { quantity } = req.body;

    const cartItem = req.session.cart.find((item) => item.cart_id === cartId);

    if (!cartItem) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }

    req.session.cartCount += quantity - cartItem.quantity;
    cartItem.quantity = quantity;
    req.session.save();

    return res.status(200).json({ cartCount: req.session.cartCount });
  } catch (err) {
    return console.error(err.message);
  }
});

router.delete('/api/cart/:id', async (req, res) => {
  const itemId = parseInt(req.params.id, 10);
  const current = req.session.cartCount;

  const itemIndex = req.session.cart.findIndex(
    (item) => item.cart_id === itemId
  );

  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  const cartItem = req.session.cart[itemIndex];
  req.session.cartCount = current - cartItem.quantity;
  req.session.cart.splice(itemIndex, 1);

  console.log(req.session.cart);

  return res.status(200).json({ cartCount: req.session.cartCount });
});

router.delete('/api/cart/', async (req, res) => {
  req.session.cart = [];
  req.session.cartCount = 0;
  return res.status(200).json({ cartCount: req.session.cartCount });
});

module.exports = router;
