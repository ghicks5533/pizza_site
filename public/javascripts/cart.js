/* eslint-disable radix */
// eslint-disable-next-line no-unused-vars
async function addItem(id) {
  const checkedBoxes = document.querySelectorAll(
    'input[type="checkbox"]:checked'
  );
  const custom = [];

  if (id === '2') {
    for (let i = 0; i < checkedBoxes.length; i++) {
      custom[i] = ''; // initialize the element in the array to an empty string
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
