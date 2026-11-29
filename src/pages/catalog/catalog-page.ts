import './catalog-page.css';

import { renderBookList } from '../../components/book-card';
import { setupBookCardEvents } from '../../components/book-card-events';
import { books } from '../../data/books';
import { filterByGenre } from '../../utils/catalog-filters';
import { searchBooks } from '../../utils/search-books';
import type { Genre } from '../../types/book';

const genreOptions: { value: Genre; label: string }[] = [
  { value: 'classic', label: 'Classic' },
  { value: 'mystery', label: 'Mystery' },
  { value: 'romance', label: 'Romance' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'science-fiction', label: 'Science Fiction' },
];

export function renderCatalogPage(): string {
  return `
    <section class="catalog">
      <div class="catalog-heading">
        <h1>Our Book Collection</h1>
        <p>Discover your next favourite story</p>
      </div>

      <form class="catalog-filters" aria-label="Book filters">
        <div class="catalog-filter">
          <label for="catalog-search">Search books</label>
          <input
            class="catalog-search"
            id="catalog-search"
            type="search"
            placeholder="Search by book title..."
          />
        </div>

        <div class="catalog-filter">
          <label for="catalog-genre">Filter by genre</label>
          <select class="catalog-genre" id="catalog-genre">
            <option value="all">All genres</option>
            ${genreOptions
              .map(
                (genre) => `
                  <option value="${genre.value}">${genre.label}</option>
                `,
              )
              .join('')}
          </select>
        </div>

        <button class="catalog-reset" type="reset">
          Reset filters
        </button>
      </form>

      <div class="catalog-results" aria-live="polite">
        <div class="book-list">
          ${renderBookList(books)}
        </div>
      </div>
    </section>
  `;
}

export function mountCatalogPage(container: HTMLElement): () => void {
  container.innerHTML = renderCatalogPage();

  let searchQuery = '';
  let selectedGenre: Genre | 'all' = 'all';

  const renderResults = (): void => {
    const filteredByGenre = filterByGenre(books, selectedGenre);
    const filteredBooks = searchBooks(filteredByGenre, searchQuery);
    const resultsContainer = container.querySelector('.catalog-results');

    if (!resultsContainer) return;

    if (filteredBooks.length === 0) {
      resultsContainer.innerHTML = `
        <p class="catalog-empty">No books found. Try changing your search or filters.</p>
      `;
      return;
    }

    resultsContainer.innerHTML = `
      <div class="book-list">
        ${renderBookList(filteredBooks)}
      </div>
    `;
  };

  const handleSearch = (event: Event): void => {
    const target = event.target as HTMLInputElement;

    if (!target.matches('.catalog-search')) return;

    searchQuery = target.value.trim();
    renderResults();
  };

  const handleGenreChange = (event: Event): void => {
    const target = event.target as HTMLSelectElement;

    if (!target.matches('.catalog-genre')) return;

    selectedGenre = target.value as Genre | 'all';
    renderResults();
  };

  const handleReset = (): void => {
    searchQuery = '';
    selectedGenre = 'all';
    renderResults();
  };

  container.addEventListener('input', handleSearch);
  container.addEventListener('change', handleGenreChange);
  container.addEventListener('reset', handleReset);

  const cleanupBookCardEvents = setupBookCardEvents(container);

  return () => {
    container.removeEventListener('input', handleSearch);
    container.removeEventListener('change', handleGenreChange);
    container.removeEventListener('reset', handleReset);
    cleanupBookCardEvents();
  };
}
