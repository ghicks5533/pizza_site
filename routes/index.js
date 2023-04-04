const express = require('express');

const router = express.Router();

/* GET home page. */
router.get('/', (req, res) => {
  if (req.session.user) {
    res.render('index', { user: req.session.user });
  } else {
    res.render('index');
  }
});

router.get('/order', (req, res) => {
  res.render('order', { user: req.session.user });
});

module.exports = router;
