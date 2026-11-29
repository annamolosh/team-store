import './style.css';

import { getRoute } from './router/router';
import { renderPage } from './pages/render-page';
import { cartStore } from './store/cart-store';

let destroyCurrentPage: (() => void) | undefined;

function updateCartCount(): void {
  const countElement = document.querySelector<HTMLElement>('#cart-count');

  if (!countElement) return;

  const count = cartStore.getState().items.reduce((total, item) => total + item.quantity, 0);

  countElement.textContent = String(count);
  countElement.hidden = count === 0;
}

function render(): void {
  const app = document.querySelector<HTMLElement>('#app');

  if (!app) {
    return;
  }

  destroyCurrentPage?.();

  const route = getRoute(window.location.hash);
  destroyCurrentPage = renderPage(app, route);
}

cartStore.subscribe(updateCartCount);
updateCartCount();

window.addEventListener('hashchange', render);

render();
