# Team Project Submission — Romkalis

## Team

- **Romkalis** (Roman Bondarchuk) — candidate in this submission
- **annamolosh** (Hanna Molash) — partner

## About the app

BookStore is a small online bookstore built with vanilla TypeScript and Vite
as a single-page app with hash routing. It opens on an "About us" page with the
team and contributions, has a book catalog with search and genre filter, and a
cart with quantity controls, line and order totals and the SALE10 promo code.
Book data is stored in the project; the cart is persisted in localStorage.

## My tasks

- Team workflow rules in README — #3, PR #19
- Cart module (add/remove/increase/decrease), TDD — #8, PR #20
- Cart total and SALE10 promo code — #9, PR #26
- Price filter and sorting logic — #10, PR #27
- GitHub Pages deploy via GitHub Actions — #6, PR #28
- Cart store with subscriptions and localStorage (SafeStorage) — #15, PR #29
- Cart page — #16, PR #30
- Promo code error messages in English — #31, PR #34
- Price and sort controls UI — #14, PR #35

## Code reviews

- PR #2 Setup: project boilerplate — commented: tests were outside the TypeScript config, suggested adding "tests" to include
- PR #22 fix: include tests in TypeScript config — commented: the change duplicated #25 and came from the old develop branch, so it should be closed as a duplicate
- PR #24 feat: implement home page — commented, then approved: resolve the books.ts conflict with #25 and move the home page into a render function for the SPA router
- PR #25 feat: add Book type, genres and mock books — approved: non-blocking notes, including cover paths pointing to images missing from the repo
- PR #32 fix: use valid genres in test fixtures — approved: thanks for catching the invalid genres
- PR #33 feat: add book search and genre filtering — approved
- PR #36 fix: resolve TypeScript errors in catalog tests — approved: generics fit well here
- PR #37 feat: implement book cards — requested changes, then approved: the catalog must use the shared cartStore instead of its own cart copy, and the page should return a cleanup function
- PR #38 fix: correct cart book cover paths — approved
- PR #39 feat: implement page routing — approved: the router ties the app together
- PR #40 feat: implement About Us page — approved
- PR #42 feat: combine Routing and About Us — approved: only a rename left
- PR #44 feat: improve home page, catalog, and cart — approved: tests pass, with a non-blocking UX idea to show on the card that a book is already in the cart
- PR #45 feat: add book search and genre filter — approved

## Links

- Deployed app: https://annamolosh.github.io/team-store/
- Repository: https://github.com/annamolosh/team-store
- Task board: https://github.com/users/annamolosh/projects/3
- Interview (me as the candidate): https://www.youtube.com/watch?v=BIat7hCeCPA
