/* Корзина: добавление, удаление, расчёт суммы через reduce, localStorage */
document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'mebeldiva-cart';
  const cartCountEl = document.querySelector('#cart-count');
  const cartListEl = document.querySelector('#cart-list');
  const cartTotalEl = document.querySelector('#cart-total');
  const cartEmptyEl = document.querySelector('#cart-empty');

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function getProductById(id) {
    return products.find((p) => p.id === id);
  }

  function updateCount(cart) {
    if (!cartCountEl) return;
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = String(total);
  }

  function renderCart() {
    const cart = loadCart();
    updateCount(cart);

    if (!cartListEl) return;

    cartListEl.textContent = '';

    if (cart.length === 0) {
      if (cartEmptyEl) cartEmptyEl.hidden = false;
      if (cartTotalEl) cartTotalEl.textContent = '0 ₽';
      return;
    }

    if (cartEmptyEl) cartEmptyEl.hidden = true;

    cart.forEach((item) => {
      const product = getProductById(item.id);
      if (!product) return;

      const li = document.createElement('li');
      li.classList.add('cart-item');

      const title = document.createElement('span');
      title.classList.add('cart-item__title');
      title.textContent = product.title + ' × ' + item.quantity;

      const price = document.createElement('span');
      price.classList.add('cart-item__price');
      price.textContent = (product.price * item.quantity).toLocaleString('ru-RU') + ' ₽';

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.classList.add('button', 'button--small', 'button--secondary');
      removeBtn.textContent = 'Удалить';
      removeBtn.dataset.removeFromCart = String(item.id);

      li.append(title, price, removeBtn);
      cartListEl.append(li);
    });

    const total = cart.reduce((sum, item) => {
      const product = getProductById(item.id);
      return product ? sum + product.price * item.quantity : sum;
    }, 0);

    if (cartTotalEl) {
      cartTotalEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }
  }

  function addToCart(id) {
    const cart = loadCart();
    const found = cart.find((item) => item.id === id);
    if (found) {
      found.quantity += 1;
    } else {
      cart.push({ id, quantity: 1 });
    }
    saveCart(cart);
    renderCart();
  }

  function removeFromCart(id) {
    let cart = loadCart();
    cart = cart.filter((item) => item.id !== id);
    saveCart(cart);
    renderCart();
  }

  // Делегирование событий: клики по кнопкам «В корзину» и «Удалить»
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-to-cart]');
    if (addBtn) {
      addToCart(Number(addBtn.dataset.addToCart));
      return;
    }

    const removeBtn = e.target.closest('[data-remove-from-cart]');
    if (removeBtn) {
      removeFromCart(Number(removeBtn.dataset.removeFromCart));
    }
  });

  renderCart();
});