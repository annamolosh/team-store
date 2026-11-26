import './style.css';

import { getRoute } from './router/router';
import { renderPage } from './pages/render-page';

function render(): void {
  const app = document.querySelector<HTMLElement>('#app');

  if (!app) {
    return;
  }

  const route = getRoute(window.location.hash);

  app.innerHTML = renderPage(route);
}

window.addEventListener('hashchange', render);

render();
