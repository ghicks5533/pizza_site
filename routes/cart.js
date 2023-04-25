const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('cart', {
    user: req.session.user,
    cart: req.session.cart,
    cartCount: req.session.cartCount,
  });
});

module.exports = router;
