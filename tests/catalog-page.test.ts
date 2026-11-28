import { beforeEach, describe, it, expect } from 'vitest';

import { renderCatalogPage, mountCatalogPage } from '../src/pages/catalog/catalog-page';
import { cartStore } from '../src/store/cart-store';
import { books } from '../src/data/books';

describe('renderCatalogPage', () => {
  it('should display all books from mock data', () => {
    const html = renderCatalogPage();

    books.forEach((book) => {
      expect(html).toContain(book.title);
    });
  });
});

describe('mountCatalogPage', () => {
  beforeEach(() => {
    cartStore.clear();
  });

  it('should connect book card events and update the shared cart', () => {
    let clickHandler: ((event: Event) => void) | undefined;

    const container = {
      innerHTML: '',
      addEventListener: (_event: string, handler: (event: Event) => void) => {
        clickHandler = handler;
      },
    } as unknown as HTMLElement;

    const button = {
      dataset: { bookId: '1' },
      closest: () => button,
    };

    mountCatalogPage(container);

    clickHandler?.({ target: button } as unknown as Event);

    expect(container.innerHTML).toContain('The Great Gatsby');
    expect(cartStore.getState().items).toEqual([{ bookId: '1', quantity: 1 }]);
  });
});
