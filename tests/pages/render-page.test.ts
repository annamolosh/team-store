import { describe, expect, it, vi } from 'vitest';
import { renderPage } from '../../src/pages/render-page';

describe('renderPage', () => {
  function createContainer(): HTMLElement {
    return {
      innerHTML: '',
      replaceChildren: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as HTMLElement;
  }

  it('should render home page', () => {
    const container = createContainer();

    const destroy = renderPage(container, 'home');

    expect(container.innerHTML).toContain('Good Books. Better mood.');
    expect(container.innerHTML).toContain('Made by our team');
    expect(container.innerHTML).toContain('Featured Books');

    destroy();
    expect(container.replaceChildren).toHaveBeenCalled();
  });

  it('should render about page', () => {
    const container = createContainer();

    const destroy = renderPage(container, 'about');

    expect(container.innerHTML).toContain('<h1>About Us</h1>');

    destroy();
    expect(container.replaceChildren).toHaveBeenCalled();
  });

  it('should render not-found page', () => {
    const container = createContainer();

    const destroy = renderPage(container, 'not-found');

    expect(container.innerHTML).toContain('<h1>404</h1>');

    destroy();
    expect(container.replaceChildren).toHaveBeenCalled();
  });
});
