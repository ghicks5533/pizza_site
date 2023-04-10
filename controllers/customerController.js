const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./pizza.db');

exports.ensureAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) {
    next();
  } else {
    res.redirect('/customer/login');
  }
};

exports.getProducts = (req, res) => {
  db.all('SELECT * FROM products', (err, products) => {
    if (err) {
      console.error(err.message);
    }
    const categorizedProducts = {};
    products.forEach((product) => {
      categorizedProducts[product.category] =
        categorizedProducts[product.category] || [];
      categorizedProducts[product.category].push(product);
    });
    res.render('products', { user: req.session.user, categorizedProducts });
  });
};
