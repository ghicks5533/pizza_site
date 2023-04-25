/* eslint-disable no-unused-vars */
/* eslint-disable radix */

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

  // eslint-disable-next-line no-undef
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

async function updateCart(cartId) {
  const quantity = parseInt(document.getElementById(`count-${cartId}`).value);
  // eslint-disable-next-line no-undef
  const result = await axios.put(`/api/cart/${cartId}`, { quantity });
  console.log(result);
  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;
}

document.querySelectorAll('input[id^="count-"]').forEach((input) => {
  input.addEventListener('change', () => {
    const cartId = input.getAttribute('data-cart-id');
    updateCart(cartId);
  });
});
