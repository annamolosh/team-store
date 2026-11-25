import { describe, expect, it } from 'vitest';

import { renderPage } from '../../src/pages/render-page';

describe('renderPage', () => {
  it('should render home page', () => {
    expect(renderPage('home')).toContain('<h1>Home</h1>');
  });

  it('should render about page', () => {
    expect(renderPage('about')).toContain('<h1>About Us</h1>');
  });

  it('should render catalog page', () => {
    expect(renderPage('catalog')).toContain('<h1>Catalog</h1>');
  });

  it('should render cart page', () => {
    expect(renderPage('cart')).toContain('<h1>Cart</h1>');
  });

  it('should render not-found page', () => {
    expect(renderPage('not-found')).toContain('<h1>404</h1>');
  });
});
