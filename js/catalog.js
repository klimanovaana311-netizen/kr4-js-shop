/* Каталог: генерация карточек, поиск, фильтр, сортировка */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#catalog-grid');
  const searchInput = document.querySelector('#search');
  const categorySelect = document.querySelector('#category');
  const sortSelect = document.querySelector('#sort');
  const countEl = document.querySelector('#catalog-count');
  const emptyEl = document.querySelector('#catalog-empty');

  if (!grid) return; // каталога нет на этой странице

  let state = {
    search: '',
    category: 'all',
    sort: 'default'
  };

  /* Создание карточки товара через createElement + textContent */
  function createCard(product) {
    const card = document.createElement('article');
    card.classList.add('item-card');
    card.dataset.id = String(product.id);
    card.dataset.category = product.category;

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.title;
    img.width = 640;
    img.height = 480;
    img.loading = 'lazy';

    const title = document.createElement('h3');
    title.textContent = product.title;

    const desc = document.createElement('p');
    desc.classList.add('desc');
    desc.textContent = product.description;

    const price = document.createElement('p');
    price.classList.add('price');
    price.textContent = 'от ' + product.price.toLocaleString('ru-RU') + ' ₽';

    const actions = document.createElement('div');
    actions.classList.add('card-actions');

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.classList.add('button', 'button--small');
    addBtn.textContent = product.isAvailable ? 'В корзину' : 'Нет в наличии';
    addBtn.disabled = !product.isAvailable;
    addBtn.dataset.addToCart = String(product.id);

    actions.append(addBtn);

    if (!product.isAvailable) {
      const badge = document.createElement('span');
      badge.classList.add('badge', 'badge--out');
      badge.textContent = 'Под заказ';
      card.append(badge);
    }

    card.append(img, title, desc, price, actions);
    return card;
  }

  /* Применение поиска, фильтра и сортировки */
  function applyFilters() {
    let list = [...products];

    // поиск по названию
    if (state.search) {
      const q = state.search.toLowerCase();
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }

    // фильтр по категории
    if (state.category !== 'all') {
      list = list.filter((p) => p.category === state.category);
    }

    // сортировка (на копии массива, исходный не меняем)
    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'title') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    }

    // очистка контейнера и вывод
    grid.textContent = '';

    if (list.length === 0) {
      emptyEl.hidden = false;
      countEl.textContent = 'Найдено: 0 товаров';
      return;
    }

    emptyEl.hidden = true;
    countEl.textContent = 'Найдено: ' + list.length + ' товаров';

    list.forEach((product) => {
      grid.append(createCard(product));
    });
  }

  // события
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value.trim();
      applyFilters();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      state.category = categorySelect.value;
      applyFilters();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      applyFilters();
    });
  }

  applyFilters();
});