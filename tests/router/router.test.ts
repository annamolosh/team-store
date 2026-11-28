import { describe, expect, it } from 'vitest';
import { getRoute } from '../../src/router/router';

describe('getRoute', () => {
  it('should return about for empty hash', () => {
    expect(getRoute('')).toBe('about');
  });

  it('should return about for #', () => {
    expect(getRoute('#')).toBe('about');
  });

  it('should return home for #/', () => {
    expect(getRoute('#/')).toBe('home');
  });

  it('should return about for #/about', () => {
    expect(getRoute('#/about')).toBe('about');
  });

  it('should return catalog for #/catalog', () => {
    expect(getRoute('#/catalog')).toBe('catalog');
  });

  it('should return cart for #/cart', () => {
    expect(getRoute('#/cart')).toBe('cart');
  });

  it('should return not-found for unknown route', () => {
    expect(getRoute('#/unknown')).toBe('not-found');
  });
});
