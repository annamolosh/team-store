import type { Route } from '../router/router';

export function renderPage(route: Route): string {
  switch (route) {
    case 'home':
      return '<h1>Home</h1>';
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
