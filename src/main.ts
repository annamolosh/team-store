import './style.css';

import { getRoute } from './router/router';
import { renderPage } from './pages/render-page';

let destroyCurrentPage: (() => void) | undefined;

function render(): void {
  const app = document.querySelector<HTMLElement>('#app');

  if (!app) {
    return;
  }

  destroyCurrentPage?.();

  const route = getRoute(window.location.hash);
  destroyCurrentPage = renderPage(app, route);
}

window.addEventListener('hashchange', render);

render();
