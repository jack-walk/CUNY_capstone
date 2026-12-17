import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import Profile from '$lib/components/Portfolio/Profile.svelte';
import ChartsDropdown from '$lib/components/Portfolio/ChartsDropdown.svelte';
import InternshipHero from '$lib/components/Portfolio/InternshipHero.svelte';
import NarrativeRail from '$lib/components/Portfolio/NarrativeRail.svelte';
import EmbedBand from '$lib/components/Portfolio/EmbedBand.svelte';
import DetailDropdown from '$lib/components/Portfolio/DetailDropdown.svelte';
import StoryHeader from '$lib/components/Portfolio/StoryHeader.svelte';
import VerticalVideoStack from '$lib/components/Portfolio/VerticalVideoStack.svelte';
import WorkSamplesGrid from '$lib/components/Portfolio/WorkSamplesGrid.svelte';

describe('Profile', () => {
  it('renders the name as a heading', () => {
    render(Profile, { props: { name: 'Max Eastman' } });
    expect(screen.getByRole('heading', { name: 'Max Eastman' })).toBeTruthy();
  });

  it('renders the tagline when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', tagline: 'Editor of The Masses' },
    });
    expect(screen.getByText('Editor of The Masses')).toBeTruthy();
  });

  it('does not render a tagline element when omitted', () => {
    const { container } = render(Profile, { props: { name: 'Max Eastman' } });
    expect(container.querySelector('.tagline')).toBeNull();
  });

  it('renders an email link when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', email: 'max@example.com' },
    });
    const link = screen.getByRole('link', { name: /email/i });
    expect(link.getAttribute('href')).toBe('mailto:max@example.com');
  });

  it('renders a GitHub link when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', github: 'maxeastman' },
    });
    const link = screen.getByRole('link', { name: /github/i });
    expect(link.getAttribute('href')).toBe('https://github.com/maxeastman');
  });

  it('renders a LinkedIn link when provided', () => {
    render(Profile, {
      props: { name: 'Max Eastman', linkedin: 'maxeastman' },
    });
    const link = screen.getByRole('link', { name: /linkedin/i });
    expect(link.getAttribute('href')).toBe(
      'https://linkedin.com/in/maxeastman'
    );
  });

  it('does not render contact links when none are provided', () => {
    const { container } = render(Profile, { props: { name: 'Max Eastman' } });
    expect(container.querySelectorAll('.contact li')).toHaveLength(0);
  });

  it('renders a photo with the name as default alt text', () => {
    render(Profile, {
      props: { name: 'Max Eastman', photo: '/photos/max.jpg' },
    });
    expect(screen.getByAltText('Max Eastman')).toBeTruthy();
  });

  it('renders a photo with explicit alt text when provided', () => {
    render(Profile, {
      props: {
        name: 'Max Eastman',
        photo: '/photos/max.jpg',
        photoAlt: 'Max Eastman in 1915',
      },
    });
    expect(screen.getByAltText('Max Eastman in 1915')).toBeTruthy();
  });

  it('keeps external photo URLs unchanged', () => {
    render(Profile, {
      props: {
        name: 'Max Eastman',
        photo: 'https://example.com/max.jpg',
        photoAlt: 'External photo',
      },
    });
    const img = screen.getByAltText('External photo');
    expect(img.getAttribute('src')).toBe('https://example.com/max.jpg');
  });

  it('renders bio bio paragraphs', () => {
    render(Profile, {
      props: {
        name: 'Max Eastman',
        bio: 'Currently editing The Masses.\n\nNext, translating Trotsky.',
      },
    });
    expect(screen.getByText('Currently editing The Masses.')).toBeTruthy();
    expect(screen.getByText('Next, translating Trotsky.')).toBeTruthy();
  });

  it('does not render the bio section when bio is omitted', () => {
    const { container } = render(Profile, { props: { name: 'Max Eastman' } });
    expect(container.querySelector('.now-next')).toBeNull();
  });
});

describe('InternshipHero', () => {
  it('renders hero title and metadata', () => {
    render(InternshipHero, {
      props: {
        title: 'Reuters internship portfolio',
        location: 'New York',
        timeframe: 'Summer 2026',
      },
    });

    expect(
      screen.getByRole('heading', { name: 'Reuters internship portfolio' })
    ).toBeTruthy();
    expect(screen.getByText('New York')).toBeTruthy();
    expect(screen.getByText('Summer 2026')).toBeTruthy();
  });
});

describe('NarrativeRail', () => {
  it('applies alignment attribute', () => {
    const { container } = render(NarrativeRail, {
      props: {
        align: 'right',
      },
    });

    const section = container.querySelector('.narrative-rail');
    expect(section?.getAttribute('data-align')).toBe('right');
  });

  it('supports wide alignment', () => {
    const { container } = render(NarrativeRail, {
      props: {
        align: 'wide',
      },
    });

    const section = container.querySelector('.narrative-rail');
    expect(section?.getAttribute('data-align')).toBe('wide');
  });

  it('supports compact spacing', () => {
    const { container } = render(NarrativeRail, {
      props: {
        compact: true,
      },
    });

    expect(
      container.querySelector('.narrative-rail')?.getAttribute('data-compact')
    ).toBe('true');
  });
});

describe('EmbedBand', () => {
  it('renders an iframe when source is provided', () => {
    render(EmbedBand, {
      props: {
        title: 'Embedded map',
        source: 'https://example.com/embed',
      },
    });

    expect(screen.getByTitle('Embedded map')).toBeTruthy();
  });
});

describe('DetailDropdown', () => {
  it('renders heading text', () => {
    render(DetailDropdown, {
      props: {
        heading: 'Reporting notes',
        children: () => 'Expanded details',
      },
    });

    expect(screen.getByText('Reporting notes')).toBeTruthy();
  });
});

describe('StoryHeader', () => {
  it('renders headline and byline', () => {
    render(StoryHeader, {
      props: {
        headline: 'A marine-park-inspired story header',
        byline: 'By Jack Walker',
      },
    });

    expect(
      screen.getByRole('heading', {
        name: 'A marine-park-inspired story header',
      })
    ).toBeTruthy();
    expect(screen.getByText('By Jack Walker')).toBeTruthy();
  });

  it('highlights a configured phrase in the headline', () => {
    const { container } = render(StoryHeader, {
      props: {
        headline: 'My summer as the Reuters news applications intern',
        accentText: 'news applications intern',
      },
    });

    expect(container.querySelector('.headline-accent')?.textContent).toBe(
      'news applications intern'
    );
  });

  it('renders a header photo credit', () => {
    render(StoryHeader, {
      props: {
        headline: 'A credited header',
        imageSrc: '/photos/header.jpg',
        imageCredit: 'Irene Adeline Milanez',
      },
    });

    expect(screen.getByText('(Irene Adeline Milanez)')).toBeTruthy();
  });
});

describe('ChartsDropdown', () => {
  it('renders heading and chart iframes', () => {
    const charts = [
      { title: 'Chart one', src: 'https://www.datawrapper.de/_/jywnK/' },
      { title: 'Chart two', src: 'https://www.datawrapper.de/_/qMpnf/' },
    ];

    const { container } = render(ChartsDropdown, {
      props: {
        heading: 'Labor and wage snapshots',
        charts,
        open: true,
      },
    });

    expect(screen.getByText('Labor and wage snapshots')).toBeTruthy();
    expect(container.querySelectorAll('iframe')).toHaveLength(2);
  });

  it('uses a custom height when configured for a chart', () => {
    render(ChartsDropdown, {
      props: {
        charts: [
          {
            title: 'Tall chart',
            src: 'https://www.datawrapper.de/_/jywnK/',
            height: 460,
          },
        ],
        open: true,
      },
    });

    expect(
      screen.getByTitle('Tall chart').style.getPropertyValue('--chart-height')
    ).toBe('460px');
  });

  it('marks an odd chart grid for centered final-chart styling', () => {
    const { container } = render(ChartsDropdown, {
      props: {
        charts: [
          { title: 'Chart one', src: 'https://www.datawrapper.de/_/jywnK/' },
          { title: 'Chart two', src: 'https://www.datawrapper.de/_/qMpnf/' },
          { title: 'Chart three', src: 'https://www.datawrapper.de/_/3IH5v/' },
        ],
        open: true,
      },
    });

    expect(container.querySelector('.charts-grid--odd')).toBeTruthy();
  });
});

describe('VerticalVideoStack', () => {
  it('renders phone-shaped video embeds', () => {
    const { container } = render(VerticalVideoStack, {
      props: {
        videos: [
          { title: 'Trending clip', src: '/videos/trending.mp4' },
          { title: 'Second clip', src: '/videos/trending-2.mp4' },
        ],
      },
    });

    expect(
      container.querySelector('.video-stack-rail')?.getAttribute('aria-label')
    ).toBe('Vertical video highlights');
    expect(container.querySelectorAll('video')).toHaveLength(2);
  });

  it('uses a custom aspect ratio when supplied', () => {
    const { container } = render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'Trending news recording',
            src: '/videos/trending.mp4',
            ratio: '1622 / 1908',
          },
        ],
      },
    });

    expect(
      container
        .querySelector('.video-frame')
        ?.style.getPropertyValue('--video-ratio')
    ).toBe('1622 / 1908');
  });

  it('renders a video poster when supplied', () => {
    render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'Previewed video',
            src: '/videos/trending.mp4',
            poster: '/videos/trending-poster.jpg',
          },
        ],
      },
    });

    expect(screen.getByTitle('Previewed video')).toHaveAttribute(
      'poster',
      '/videos/trending-poster.jpg'
    );
  });

  it('renders a video credit', () => {
    render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'Birding clip',
            src: '/videos/birding.mp4',
            caption: 'Talking about BIRDS!',
            credit: 'Marianna Schultz',
          },
        ],
      },
    });

    const meta = screen.getByText('Talking about BIRDS!').closest('figcaption');
    expect(meta?.textContent).toContain('(Marianna Schultz)');
    expect(meta?.textContent).not.toContain('·');
  });

  it('supports a light video frame', () => {
    const { container } = render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'Trending news recording',
            src: '/videos/trending.mp4',
            lightFrame: true,
          },
        ],
      },
    });

    expect(container.querySelector('.video-frame--light')).toBeTruthy();
  });

  it('renders iframe embeds when configured', () => {
    render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'LinkedIn video',
            src: 'https://www.linkedin.com/embed/feed/update/example',
            embed: true,
            ratio: '504 / 399',
          },
        ],
      },
    });

    const iframe = screen.getByTitle('LinkedIn video');
    expect(iframe.getAttribute('src')).toBe(
      'https://www.linkedin.com/embed/feed/update/example'
    );
  });

  it('renders a captioned image in the video rail', () => {
    const { container } = render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'Office view',
            src: '/selfie.JPG',
            image: true,
            caption: 'The view from 3 Times Square!',
          },
        ],
      },
    });

    expect(screen.getByAltText('Office view')).toBeTruthy();
    expect(screen.getByText('The view from 3 Times Square!')).toBeTruthy();
    expect(container.querySelector('.video-frame--image')).toBeTruthy();
  });

  it('wraps an image preview in a link when configured', () => {
    render(VerticalVideoStack, {
      props: {
        videos: [
          {
            title: 'Reuters live page',
            src: '/blog2.png',
            image: true,
            href: 'https://www.reuters.com/live-page',
          },
        ],
      },
    });

    expect(
      screen.getByRole('link', { name: 'Reuters live page' })
    ).toHaveAttribute('href', 'https://www.reuters.com/live-page');
  });

  it('supports overlay media without changing the text flow', () => {
    const { container } = render(VerticalVideoStack, {
      props: {
        overlayMedia: true,
      },
    });

    expect(
      container
        .querySelector('.video-stack-rail')
        ?.getAttribute('data-overlay-media')
    ).toBe('true');
  });
});

describe('WorkSamplesGrid', () => {
  it('renders provided sample cards', () => {
    render(WorkSamplesGrid, {
      props: {
        sectionTitle: 'Additional work samples',
        items: [
          {
            outlet: 'Reuters',
            title: 'Election visual package',
            description: 'A chart-driven package',
            href: 'https://example.com/work',
          },
        ],
      },
    });

    expect(
      screen.getByRole('heading', { name: 'Additional work samples' })
    ).toBeTruthy();
    expect(screen.getByText('Election visual package')).toBeTruthy();
    expect(
      screen.getByRole('link', { name: 'Read Election visual package' })
    ).toBeTruthy();
    expect(screen.queryByText('Read →')).toBeNull();
  });
});
