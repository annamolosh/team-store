import { getHomePage } from './home/home-page';
import { mountAboutPage } from './about/about-page';
import { mountCatalogPage } from './catalog/catalog-page';
import { renderCartPage } from './cart/cart-page';

import type { Route } from '../router/router';

export function renderPage(container: HTMLElement, route: Route): () => void {
  switch (route) {
    case 'home':
      container.innerHTML = getHomePage();
      return () => container.replaceChildren();

    case 'about':
      mountAboutPage(container);
      return () => container.replaceChildren();

    case 'catalog':
      return mountCatalogPage(container);

    case 'cart':
      return renderCartPage(container);

    case 'not-found':
      container.innerHTML = '<h1>404</h1>';
      return () => container.replaceChildren();
  }
}
