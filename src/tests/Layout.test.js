import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import SiteHeader from '$lib/components/Layout/SiteHeader.svelte';
import SiteFooter from '$lib/components/Layout/SiteFooter.svelte';

describe('SiteHeader', () => {
  it('renders the left-aligned JACK-WALKER link', () => {
    render(SiteHeader);
    const link = screen.getByRole('link', { name: '[JACK-WALKER]' });
    expect(link.getAttribute('href')).toBe('https://jackwalker.xyz');
  });

  it('renders right-side social links', () => {
    render(SiteHeader, {
      props: {
        emailLabel: 'Email',
        emailHref: 'mailto:jackwalkerwv@gmail.com',
        linkedinLabel: 'LinkedIn',
        linkedinHref: 'https://www.linkedin.com/in/jacktmwalker/',
        githubLabel: 'Github',
        githubHref: 'https://github.com/jack-walk',
        blueskyLabel: 'Bluesky',
        blueskyHref: 'https://bsky.app/profile/jackwalker.bsky.social',
      },
    });

    expect(screen.getByRole('link', { name: 'Email' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Github' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Bluesky' })).toBeTruthy();
  });

  it('renders custom center label and href', () => {
    render(SiteHeader, {
      props: {
        centerLabel: '[PORTFOLIO]',
        centerHref: 'https://example.com',
      },
    });

    const link = screen.getByRole('link', { name: '[PORTFOLIO]' });
    expect(link.getAttribute('href')).toBe('https://example.com');
  });
});

describe('SiteFooter', () => {
  it('renders the author footer label and bio', () => {
    render(SiteFooter);
    expect(screen.getByText('About the Author')).toBeTruthy();
    expect(
      screen.getByText(/Jack Walker is a data journalist based in Brooklyn/i)
    ).toBeTruthy();
  });

  it('renders footer contact links', () => {
    render(SiteFooter);
    expect(
      screen.getByRole('link', { name: 'jack.walker73@journalism.cuny.edu' })
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'jackwalker.xyz' })).toBeTruthy();
  });

  it('renders the footer copyright', () => {
    render(SiteFooter);
    expect(screen.getByText('© Walker 2026')).toBeTruthy();
  });
});
