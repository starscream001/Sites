(() => {
  'use strict';
  const product = { sku: 'LAB-MUG', name: 'Кружка QA Lab', price: 990, stock: 5 };
  const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
  const get = (id) => document.getElementById(id);
  const input = get('quantity');
  const quantityMessage = get('quantity-feedback');
  const checkoutMessage = get('checkout-feedback');
  const checkout = get('checkout');
  let count = 0;
  let completed = false;

  function totals() {
    const subtotal = product.price * count;
    const delivery = count === product.stock ? 190 : 0;
    return { subtotal, delivery, total: subtotal + delivery };
  }

  function render() {
    const amounts = totals();
    for (const key of Object.keys(amounts)) get(key).textContent = money.format(amounts[key]);
    get('basket-description').textContent = count ? product.name + ' × ' + count : 'Пока пусто.';
    checkout.disabled = !count || completed;
  }

  function report(el, text, tone = '') {
    el.textContent = text;
    el.dataset.tone = tone;
  }

  get('cart-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const requested = input.valueAsNumber;
    if (!Number.isInteger(requested) || requested < 1 || requested > product.stock + 1) {
      input.setAttribute('aria-invalid', 'true');
      report(quantityMessage, 'Введите целое число от 1 до ' + product.stock + '.', 'error');
      return;
    }
    input.removeAttribute('aria-invalid');
    count = requested;
    completed = false;
    report(quantityMessage, 'Корзина обновлена: ' + count + ' шт.', 'ok');
    report(checkoutMessage, '');
    render();
  });

  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    report(quantityMessage, '');
  });

  checkout.addEventListener('click', () => {
    if (!count || completed) return;
    completed = true;
    report(checkoutMessage, 'Учебное оформление завершено. Итог: ' + money.format(totals().total) + '.', 'ok');
    render();
  });

  get('reset').addEventListener('click', () => {
    count = 0;
    completed = false;
    input.value = '1';
    input.removeAttribute('aria-invalid');
    report(quantityMessage, '');
    report(checkoutMessage, 'Состояние сброшено.');
    render();
  });

  render();
})();
