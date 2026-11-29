import { describe, it, expect } from 'vitest';

import { renderAboutPage, mountAboutPage } from '../src/pages/about/about-page';

describe('renderAboutPage', () => {
  it('should display the About Us heading and project description', () => {
    const html = renderAboutPage();

    expect(html).toContain('About Us');
    expect(html).toContain('BookStore');
    expect(html).toContain('Our Team');
  });

  it('should display both team members', () => {
    const html = renderAboutPage();

    expect(html).toContain('Anna Molosh');
    expect(html).toContain('Roman Bondarchuk');
  });

  it('should contain GitHub links for both team members', () => {
    const html = renderAboutPage();

    expect(html).toContain('https://github.com/annamolosh');
    expect(html).toContain('https://github.com/Romkalis');
  });

  it('should contain photos with alternative text', () => {
    const html = renderAboutPage();

    expect(html).toContain('alt="Anna Molosh"');
    expect(html).toContain('alt="Roman Bondarchuk"');
    expect(html).toContain('developer-1.jpeg');
    expect(html).toContain('developer-2.jpeg');
  });
});

describe('mountAboutPage', () => {
  it('should render the About Us page inside the container', () => {
    const container = {
      innerHTML: '',
    } as HTMLElement;

    mountAboutPage(container);

    expect(container.innerHTML).toContain('About Us');
    expect(container.innerHTML).toContain('Our Team');
    expect(container.innerHTML).toContain('Anna Molosh');
    expect(container.innerHTML).toContain('Roman Bondarchuk');
  });
});
