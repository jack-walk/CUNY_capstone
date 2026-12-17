import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/svelte';
import { readdirSync } from 'node:fs';
import Homepage from '../routes/+page.svelte';

describe('Homepage', () => {
  it('references the anniversary artwork with the exact static filename', () => {
    const { getByAltText } = render(Homepage);
    const src = getByAltText('Audio Files party.').getAttribute('src');

    expect(src).toBe('/photos/audio-files-bday.jpg');
    expect(readdirSync('static/photos')).toContain(src.split('/').pop());
  });

  it('renders the reporting links as absolute external URLs', () => {
    const { container } = render(Homepage);
    const hrefs = Array.from(container.querySelectorAll('a[href]'), (link) =>
      link.getAttribute('href')
    );

    expect(hrefs).toEqual(
      expect.arrayContaining([
        'https://www.instagram.com/p/De-OGXJRLsh/',
        'https://www.advocate.com/news/culture/mens-knitting-groups-nyc',
        'https://www.them.us/culture/mens-knitting-groups-nyc',
        'https://www.nycitynewsservice.com/2026/11/11/these-new-yorkers-worried-that-knitting-would-make-them-less-masculine-then-they-met-the-guys/',
        'https://www.instagram.com/p/DffNzWORxa3/',
        'https://www.advocate.com/news/culture/lgbtq-wikipedia-editor-conference-montreal',
        'https://www.nycitynewsservice.com/2026/11/12/can-ai-advertising-help-save-small-businesses/',
        'https://www.thecityreporter.nyc/2026/10/29/broker-fee-violations-apartment-hunt-tenants-fare-act/',
        'https://gaycitynews.com',
      ])
    );
  });
});
