const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./pizza.db');

exports.getProducts = (req, res) => {
  db.all('SELECT * FROM products', (err, products) => {
    if (err) {
      console.error(err.message);
    }
    const prod = {};
    products.forEach((product) => {
      prod[product.category] = prod[product.category] || [];
      prod[product.category].push(product);
    });
    res.render('products', { user: req.session.user, prod });
  });
};

// export the router
const express = require('express');

const prodRouter = express.Router();
prodRouter.get('/products', exports.getProducts);
module.exports = prodRouter;
