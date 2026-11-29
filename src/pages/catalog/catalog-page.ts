import { renderBookList } from '../../components/book-card';
import { setupBookCardEvents } from '../../components/book-card-events';
import { books } from '../../data/books';

export function renderCatalogPage(): string {
  return `
    <section class="catalog">
    <div class="catalog-heading">
    <h1>Our Book Collection</h1>
    <p>Discover your next favourite story</p>
    </div>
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
