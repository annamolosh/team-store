import { cartStore } from '../store/cart-store';

export function setupBookCardEvents(container: HTMLElement): () => void {
  const handleClick = (event: Event) => {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>('[data-book-id]');

    if (!button) return;

    const bookId = button.dataset.bookId;
    if (!bookId) return;

    cartStore.add(bookId);
  };

  container.addEventListener('click', handleClick);

  return () => {
    container.removeEventListener('click', handleClick);
  };
}
