import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import { readdirSync } from 'node:fs';
import Homepage from '../routes/+page.svelte';

describe('Homepage', () => {
  it('renders the article header with the main article image', () => {
    const { getByAltText } = render(Homepage);
    const src = getByAltText(
      'On a city street, person waits in line at the ticket counter outside of a movie theater.'
    ).getAttribute('src');

    expect(src).toBe('/photos/dickie-1.jpeg');
    expect(readdirSync('static/photos')).toContain(src.split('/').pop());
  });

  it('displays the main article byline with Jack Walker link', () => {
    const { container } = render(Homepage);
    const link = container.querySelector('a[href="https://jackwalker.xyz"]');

    expect(link).toBeTruthy();
    expect(link?.textContent).toContain('Jack Walker');
  });

  it('renders action buttons for Methodology and Credits', () => {
    render(Homepage);
    expect(screen.getByRole('button', { name: 'Methodology' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Credits' })).toBeTruthy();
  });
});
