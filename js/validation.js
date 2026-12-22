/* Валидация формы заявки без alert() */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#order-form');
  if (!form) return;

  const nameInput = form.querySelector('#order-name');
  const emailInput = form.querySelector('#order-email');
  const phoneInput = form.querySelector('#order-phone');
  const messageEl = form.querySelector('#form-message');

  function showError(input, text) {
    const field = input.closest('.field');
    let errorEl = field.querySelector('.field-error');
    if (!errorEl) {
      errorEl = document.createElement('p');
      errorEl.classList.add('field-error');
      field.append(errorEl);
    }
    errorEl.textContent = text;
    input.setAttribute('aria-invalid', 'true');
  }

  function clearError(input) {
    const field = input.closest('.field');
    const errorEl = field.querySelector('.field-error');
    if (errorEl) errorEl.remove();
    input.removeAttribute('aria-invalid');
  }

  function showMessage(text, isSuccess) {
    if (!messageEl) return;
    messageEl.textContent = text;
    messageEl.classList.toggle('form-message--success', isSuccess);
    messageEl.classList.toggle('form-message--error', !isSuccess);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;

    // имя
    clearError(nameInput);
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Введите имя');
      isValid = false;
    }

    // email
    clearError(emailInput);
    const email = emailInput.value.trim();
    if (!email) {
      showError(emailInput, 'Введите email');
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showError(emailInput, 'Некорректный email');
      isValid = false;
    }

    // телефон (необязателен, но если заполнен — проверить)
    clearError(phoneInput);
    const phone = phoneInput.value.trim();
    if (phone && !/^\+?[\d\s\-()]{10,}$/.test(phone)) {
      showError(phoneInput, 'Некорректный телефон');
      isValid = false;
    }

    if (!isValid) {
      showMessage('Проверьте поля формы', false);
      return;
    }

    // имитация отправки
    showMessage('Заявка подготовлена! Мы свяжемся с вами.', true);
    form.reset();
  });
});