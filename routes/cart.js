const express = require('express');

const router = express.Router();

router.get('/cart', (req, res) => {
  res.render('cart', {
    title: 'Cart Summary',
    cart: req.session.cart,
    cartCount: req.session.cartCount,
  });
});

module.exports = router;
