/* async function addItem(id) {
  // Make a web service call to add item to cart using Axios
  const result = await axios.post('/api/cart', {
    product_id: id,
    quantity: 1,
  });

  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;
}

const result = axios.get('/api/cart');
const cartCountElement = document.querySelector('#cart-count');
cartCountElement.textContent = result.data.cartCount;
*/
