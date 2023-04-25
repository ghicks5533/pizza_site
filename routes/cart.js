const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const router = express.Router();

const db = new sqlite3.Database('./pizza.db', (err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
  } else {
    console.log('Connected to the pizza.db database.');
  }
});

// Update the cart item in the database
async function updateCartItemQuantity(id, quantity) {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE cart SET quantity = ? WHERE id = ?',
      [quantity, id],
      (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      }
    );
  });
}

// Get the current cart count from the database
async function getCartCount() {
  return new Promise((resolve, reject) => {
    db.get('SELECT SUM(quantity) as cartCount FROM cart', [], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row.cartCount);
      }
    });
  });
}

router.put('/api/cart/:id', async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  try {
    // Update the cart item in the database
    await updateCartItemQuantity(id, quantity);

    // Get the updated cart count
    const updatedCartCount = await getCartCount();

    res.status(200).json({ cartCount: updatedCartCount });
  } catch (error) {
    console.error('Error updating cart item quantity:', error);
    res.status(500).json({ message: 'Error updating cart item quantity' });
  }
});

router.get('/', (req, res) => {
  res.render('cart', {
    user: req.session.user,
    cart: req.session.cart,
    cartCount: req.session.cartCount,
  });
});

module.exports = router;
