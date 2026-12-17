import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import Image from '$lib/components/Media/Image.svelte';
import AudioPlayer from '$lib/components/Media/AudioPlayer.svelte';

describe('Image', () => {
  it('renders an image with alt text', () => {
    render(Image, { props: { src: '/photo.jpg', alt: 'A test photo' } });
    const img = screen.getByAltText('A test photo');
    expect(img).toBeTruthy();
    expect(img.getAttribute('loading')).toBe('lazy');
  });

  it('renders a caption when provided', () => {
    render(Image, {
      props: {
        src: '/photo.jpg',
        alt: 'A photo',
        caption: 'Downtown Manhattan',
      },
    });
    expect(screen.getByText('Downtown Manhattan')).toBeTruthy();
  });

  it('renders a credit when provided', () => {
    render(Image, {
      props: {
        src: '/photo.jpg',
        alt: 'A photo',
        credit: 'Photo by Jane Doe',
      },
    });
    expect(screen.getByText('(Photo by Jane Doe)')).toBeTruthy();
  });

  it('does not render figcaption when no caption or credit', () => {
    const { container } = render(Image, {
      props: { src: '/photo.jpg', alt: 'A photo' },
    });
    expect(container.querySelector('figcaption')).toBeNull();
  });

  it('keeps external URLs unchanged', () => {
    render(Image, {
      props: { src: 'https://example.com/photo.jpg', alt: 'External' },
    });
    const img = screen.getByAltText('External');
    expect(img.getAttribute('src')).toBe('https://example.com/photo.jpg');
  });

  it('resolves local paths through asset()', () => {
    render(Image, {
      props: { src: '/images/local.jpg', alt: 'Local' },
    });
    const img = screen.getByAltText('Local');
    // Our mock returns the path unchanged
    expect(img.getAttribute('src')).toBe('/images/local.jpg');
  });
});

describe('AudioPlayer', () => {
  it('renders an accessible audio player with controls', () => {
    render(AudioPlayer, {
      props: {
        src: '/audio/interview.mp3',
        title: 'Interview excerpt',
        imageSrc: '/photos/interview.jpg',
        imageAlt: 'Two people in a recording studio',
        imageCredit: 'Jack Walker',
        caption: 'Recorded in the radio studio.',
      },
    });

    const audio = screen.getByLabelText('Interview excerpt');
    expect(
      screen.getByAltText('Two people in a recording studio')
    ).toBeTruthy();
    expect(audio.hasAttribute('controls')).toBe(true);
    expect(audio.querySelector('source')?.getAttribute('src')).toBe(
      '/audio/interview.mp3'
    );
    expect(screen.getByText('Recorded in the radio studio.')).toBeTruthy();
    expect(screen.getByText('(Jack Walker)')).toBeTruthy();
  });

  it('uses the segment title as fallback artwork text', () => {
    render(AudioPlayer, {
      props: {
        src: '/audio/interview.wav',
        title: 'Studio interview',
        imageSrc: '/photos/interview.jpg',
      },
    });

    expect(screen.getByAltText('Artwork for Studio interview')).toBeTruthy();
  });

  it('renders a square artwork placeholder when requested', () => {
    render(AudioPlayer, {
      props: {
        title: 'Upcoming segment',
        imagePlaceholder: true,
      },
    });

    expect(
      screen.getByRole('img', { name: 'Artwork placeholder' })
    ).toBeTruthy();
  });

  it('renders a placeholder control when audio is not supplied yet', () => {
    render(AudioPlayer, {
      props: {
        title: 'Tktk',
        imageSrc: '/photos/interview.jpg',
      },
    });

    const placeholder = screen.getByLabelText('Tktk audio placeholder');
    expect(placeholder.hasAttribute('controls')).toBe(true);
    expect(placeholder.getAttribute('aria-disabled')).toBe('true');
  });

  it('keeps external audio URLs unchanged and supports downloads', () => {
    render(AudioPlayer, {
      props: {
        src: 'https://example.com/interview.mp3',
        title: 'External interview',
        download: true,
      },
    });

    expect(
      screen.getByRole('link', { name: 'Download audio' })
    ).toHaveAttribute('href', 'https://example.com/interview.mp3');
  });
});
