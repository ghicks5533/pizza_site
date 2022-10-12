const sqlite3 = require('sqlite3').verbose();

// Create DB

const db = new sqlite3.Database('./pizza.db', (err) => {
  if (err) {
    console.error(err.message);
  }
});

db.serialize(() => {
  db.run('DROP TABLE IF EXISTS customers');
  db.run('DROP TABLE IF EXISTS products');
  db.run('DROP TABLE IF EXISTS customizations');
  db.run('DROP TABLE IF EXISTS orders');
  db.run('DROP TABLE IF EXISTS order_lines');
  db.run('DROP TABLE IF EXISTS order_line_customizations');

  db.run(
    'CREATE TABLE customers (id integer PRIMARY KEY AUTOINCREMENT, name text,username text UNIQUE, email text UNIQUE, password text)'
  );
  db.run(
    'CREATE TABLE products (id integer PRIMARY KEY AUTOINCREMENT,name text,description text,category text,image text)'
  );
  db.run(
    'CREATE TABLE customizations (id integer PRIMARY KEY AUTOINCREMENT,name text,category text)'
  );
  db.run(
    'CREATE TABLE orders (id integer PRIMARY KEY AUTOINCREMENT,customer_id integer REFERENCES customers (id),created_at timestamp)'
  );
  db.run(
    'CREATE TABLE order_lines (id integer PRIMARY KEY AUTOINCREMENT,order_id integer REFERENCES orders (id),product_id integer REFERENCES products(id),quantity integer)'
  );
  db.run(
    'CREATE TABLE order_line_customizations (id integer PRIMARY KEY AUTOINCREMENT,order_line_id integer REFERENCES order_lines (id),customization_id integer REFERENCES customizations (id))'
  );

  db.run(
    "INSERT INTO customers (name, username, email, password) VALUES ('Red Hawk', 'rhawk', 'test@miamioh.edu', '$2b$10$qtcZLq9ouJrwPn8jGSmcku1JKo2bWr9BGKH6LE37mll2ehdfIdFcS')"
  );
  db.run(
    "INSERT INTO products (name, description, category, image) VALUES ('Build Your Own!', 'Build your own pizza!', 'BYO', 'images/cheese.jpg')"
  );
  db.run(
    "INSERT INTO products (name, description, category, image) VALUES ('Veggie Lovers', 'Run it through the garden!', 'Pizzas', 'images/veggie.jpg')"
  );
  db.run(
    "INSERT INTO products (name, description, category, image) VALUES ('Breadsticks', 'Garlic breadsticks and dipping sauce.', 'Sides', 'images/breadsticks.jpg')"
  );

  db.run(
    "INSERT INTO customizations (name, category) VALUES ('Pepperoni', 'Meat Topping')"
  );
  db.run(
    "INSERT INTO customizations (name, category) VALUES ('Sausage', 'Meat Topping')"
  );
  db.run(
    "INSERT INTO customizations (name, category) VALUES ('Jalepenos', 'Veggie Topping')"
  );
  db.run(
    "INSERT INTO customizations (name, category) VALUES ('Mushrooms', 'Veggie Topping')"
  );

  db.run(
    "INSERT INTO orders (customer_id, created_at) VALUES (1, '2019-04-07 14:51:08.131249')"
  );
  db.run(
    "INSERT INTO orders (customer_id, created_at) VALUES (1, '2019-04-07 14:51:14.740154')"
  );

  db.run(
    'INSERT INTO order_lines (order_id, product_id, quantity) VALUES (1, 2, 1)'
  );
  db.run(
    'INSERT INTO order_lines (order_id, product_id, quantity) VALUES (2, 1, 1)'
  );
  db.run(
    'INSERT INTO order_lines (order_id, product_id, quantity) VALUES (2, 3, 2)'
  );

  db.run(
    'INSERT INTO order_line_customizations (order_line_id, customization_id) VALUES (2, 1)'
  );
  db.run(
    'INSERT INTO order_line_customizations (order_line_id, customization_id) VALUES (2, 2)'
  );
});
