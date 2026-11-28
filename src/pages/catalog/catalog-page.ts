import { renderBookList } from '../../components/book-card';
import { setupBookCardEvents } from '../../components/book-card-events';
import { books } from '../../data/books';

export function renderCatalogPage(): string {
  return `
    <section class="catalog">
      <h1>Book Catalog</h1>
      <div class="book-list">
        ${renderBookList(books)}
      </div>
    </section>
  `;
}

export function mountCatalogPage(container: HTMLElement): () => void {
  container.innerHTML = renderCatalogPage();
  return setupBookCardEvents(container);
}
