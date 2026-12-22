/* Модальное окно товара (доступное, через <dialog>) */
document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.querySelector('#product-dialog');
  const openButtons = document.querySelectorAll('[data-open-product]');

  if (!dialog) return;

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.openProduct);
      const product = products.find((p) => p.id === id);
      if (!product) return;

      dialog.querySelector('#dialog-title').textContent = product.title;
      dialog.querySelector('#dialog-desc').textContent = product.description;
      dialog.querySelector('#dialog-price').textContent =
        'от ' + product.price.toLocaleString('ru-RU') + ' ₽';

      dialog.showModal();
    });
  });

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
});