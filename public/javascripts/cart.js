const axios = require('axios');

/* eslint-disable radix */
// eslint-disable-next-line no-unused-vars
async function addItem(id) {
  const checkedBoxes = document.querySelectorAll(
    'input[type="checkbox"]:checked'
  );
  const custom = [];

  if (id === '2') {
    for (let i = 0; i < checkedBoxes.length; i++) {
      custom[i] = '';
      custom[i] += checkedBoxes[i].value;
    }
  }

  console.log(custom);

  const result = await axios.post('/api/cart', {
    product_id: parseInt(id),
    quantity: 1,
    customizations: custom,
  });

  if (id === '2') {
    for (let i = 0; i < checkedBoxes.length; i++) {
      checkedBoxes[i].checked = false;
    }
  }

  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;
}

document.addEventListener('DOMContentLoaded', () => {
  const increaseButtons = document.querySelectorAll('.increase-quantity');

  increaseButtons.forEach((button) => {
    button.addEventListener('click', async (event) => {
      const { id, quantity } = event.target.dataset;
      const currentQuantity = parseInt(quantity);
      const newQuantity = currentQuantity + 1;

      try {
        const response = await axios.put(`/api/cart/${id}`, {
          quantity: newQuantity,
        });

        if (response.status === 200) {
          const { cartCount } = response.data;
          document.getElementById('cart-count').innerText = cartCount;

          const targetElement = event.target;
          targetElement.dataset.quantity = newQuantity;
          targetElement.parentElement.previousElementSibling.innerText =
            newQuantity;
        }
      } catch (error) {
        console.error('Error updating cart item quantity:', error);
      }
    });
  });
});
