import { getHomePage } from './home/home-page';
import type { Route } from '../router/router';

export function renderPage(route: Route): string {
  switch (route) {
    case 'home':
      return getHomePage();

    case 'about':
      return '<h1>About Us</h1>';

    case 'catalog':
      return '<h1>Catalog</h1>';

    case 'cart':
      return '<h1>Cart</h1>';

    case 'not-found':
      return '<h1>404</h1>';
  }
}
