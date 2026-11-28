export type Route = 'home' | 'about' | 'catalog' | 'cart' | 'not-found';

export function getRoute(hash: string): Route {
  switch (hash) {
    case '':
    case '#':
      return 'about';
    case '#/':
      return 'home';
    case '#/about':
      return 'about';
    case '#/catalog':
      return 'catalog';
    case '#/cart':
      return 'cart';
    default:
      return 'not-found';
  }
}
