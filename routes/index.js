const express = require('express');

const router = express.Router();
const prodRouter = require('./prod');

/* GET home page. */
router.get('/', (req, res) => {
  if (req.session.user) {
    res.render('index', { user: req.session.user });
  } else {
    res.render('index');
  }
});

router.use('/products', prodRouter);

module.exports = router;
