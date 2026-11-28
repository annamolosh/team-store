import developer1 from '../../assets/images/developer-2.jpeg';
import developer2 from '../../assets/images/developer-1.jpeg';

export function renderAboutPage(): string {
  return `
    <section class="about-page">
      <div class="about-intro">
        <h1>About Us</h1>
        <p>
  <strong class="about-intro__brand">BookStore</strong> is a team
  project created by two RS School students.
  Our application allows users to explore books, search by title,
  filter by genre and manage their shopping cart.
</p>

<a
  class="about-intro__link"
  href="https://github.com/rolling-scopes-school/tasks/blob/master/fullstack-engineering/tasks/team-project-interview/README.md"
  target="_blank"
  rel="noopener noreferrer"
>
  Learn more about the project
</a>
      </div>

      <section class="team-section">
        <h2>Our Team</h2>

        <div class="team-members">
          <article class="team-member">
            <img
              class="team-member__photo"
              src="${developer1}"
              alt="Anna Molosh"
            />

            <div class="team-member__info">
              <h3>Hanna Molash</h3>
              <a
                class="team-member__github"
                href="https://github.com/annamolosh"
                target="_blank"
                rel="noopener noreferrer"
              >
                @annamolosh
              </a>

              <p>
                Project setup and tooling, home page development, book data and TypeScript types. Book catalog with search and genre filtering, responsive book cards and add-to-cart integration. Unit testing, TypeScript fixes and security improvements. Application routing.
              </p>
            </div>
          </article>

          <article class="team-member">
            <img
              class="team-member__photo"
              src="${developer2}"
              alt="Roman Bondarchuk"
            />

            <div class="team-member__info">
              <h3>Roman Bondachuk</h3>
              <a
                class="team-member__github"
                href="https://github.com/Romkalis"
                target="_blank"
                rel="noopener noreferrer"
              >
                @Romkalis
              </a>

              <p>
                Cart and pricing logic: add/remove/quantity, line and order totals, the SALE10 promo code. Shared cart store with localStorage persistence. Cart page, price filter and sorting, deployment to GitHub Pages, team workflow rules.
              </p>
            </div>
          </article>
        </div>
      </section>
    </section>
  `;
}

export function mountAboutPage(container: HTMLElement): void {
  container.innerHTML = renderAboutPage();
}
