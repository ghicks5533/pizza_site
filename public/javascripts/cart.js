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

async function updateCart(id) {
  const quantity = parseInt(document.getElementById(`count-${id}`).value);
  // eslint-disable-next-line no-undef
  const result = await axios.put(`/api/cart/${id}`, { quantity });
  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;
}

document.querySelectorAll('input[id^="count-"]').forEach((input) => {
  input.addEventListener('change', () => {
    const cartId = input.getAttribute('data-cart-id');
    updateCart(cartId);
  });
});

async function deleteItem(id) {
  // eslint-disable-next-line no-undef
  const result = await axios.delete(`/api/cart/${id}`);
  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;

  const row = document.querySelector(`tr[cart-id="${id}"]`);
  console.log(id, row);
  if (row) {
    row.remove();
  }
}

async function deleteCart() {
  // eslint-disable-next-line no-undef
  const result = await axios.delete(`/api/cart/`);
  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;

  const tbody = document.querySelector('tbody');
  tbody.innerHTML = '';
}

async function submitCart() {
  // eslint-disable-next-line no-undef
  const result = await axios.post(`/cart/submit`);
  const cartCountElement = document.querySelector('#cart-count');
  cartCountElement.textContent = result.data.cartCount;

  const tbody = document.querySelector('tbody');
  tbody.innerHTML = '';
}
