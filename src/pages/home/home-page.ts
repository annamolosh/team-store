import developer1 from '../../assets/images/developer-1.jpeg';
import developer2 from '../../assets/images/developer-2.jpeg';
import { renderBookList } from '../../components/book-card';
import { setupBookCardEvents } from '../../components/book-card-events';
import { books } from '../../data/books';
import { getRandomBooks } from '../../utils/random-books';

export function getHomePage(): string {
  return `
    <section class="hero">
      <h1>Good Books. Better mood.</h1>
      <p>
        Explore our collection of books and find stories that inspire, entertain, and stay with
        you forever.
      </p>
      <a href="#/catalog" class="button">Explore Books</a>
    </section>

    <section class="about" id="about">
      <div class="about-images">
        <img src="${developer1}" alt="Team member" class="about-image" />
        <img src="${developer2}" alt="Team member" class="about-image" />
      </div>
      <div class="about-content">
        <h2>Made by our team</h2>
        <p>
          BookStore is a team project. Discover our team members, explore their contributions, and
          see how we brought this project to life.
        </p>
        <a href="#/about" class="button">About Us</a>
      </div>
    </section>

    <section class="featured-books" id="featured-books">
      <div class="featured-header">
        <div>
          <span class="featured-label">OUR COLLECTION</span>
          <h2>Featured Books</h2>
        </div>
        <a href="#/catalog" class="button">View All Books</a>
      </div>
      <div id="books-container" class="book-list">
      ${renderBookList(getRandomBooks(books))}
      </div>
    </section>
  `;
}

export function mountHomePage(container: HTMLElement): () => void {
  container.innerHTML = getHomePage();

  const cleanup = setupBookCardEvents(container);

  return () => {
    cleanup();
    container.replaceChildren();
  };
}
