import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen, waitFor } from '@testing-library/svelte';
import Scrollama from '$lib/components/Compositions/Scrollama.svelte';

const { scrollers } = vi.hoisted(() => ({ scrollers: [] }));

vi.mock('scrollama', () => ({
  default: () => {
    const scroller = {
      setup: vi.fn().mockReturnThis(),
      onStepEnter: vi.fn().mockReturnThis(),
      onStepProgress: vi.fn().mockReturnThis(),
      resize: vi.fn(),
      destroy: vi.fn(),
    };
    scrollers.push(scroller);
    return scroller;
  },
}));

describe('Scrollama', () => {
  const images = Array.from({ length: 7 }, (_, index) => ({
    src: `/image-${index}.jpg`,
    alt: `Image ${index}`,
  }));
  let resizeListeners;
  let scrollRestoration;

  beforeEach(() => {
    scrollers.length = 0;
    resizeListeners = [];
    scrollRestoration = Object.getOwnPropertyDescriptor(
      history,
      'scrollRestoration'
    );
    Object.defineProperty(history, 'scrollRestoration', {
      configurable: true,
      writable: true,
      value: 'auto',
    });
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    const addEventListener = window.addEventListener.bind(window);
    vi.spyOn(window, 'addEventListener').mockImplementation(
      function (type, listener, options) {
        if (type === 'resize') resizeListeners.push(listener);
        return addEventListener(type, listener, options);
      }
    );
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    resizeListeners.forEach((listener) =>
      window.removeEventListener('resize', listener)
    );
    if (scrollRestoration) {
      Object.defineProperty(history, 'scrollRestoration', scrollRestoration);
    } else {
      delete history.scrollRestoration;
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it.each([
    ['desktop', 1024, '.scrolly-step'],
    ['mobile', 375, '.scrolly-mobile-step'],
  ])(
    'updates images and captions as %s steps progress',
    async (_viewport, width, selector) => {
      vi.stubGlobal('innerWidth', width);
      const { container } = render(Scrollama, {
        props: { images, stepOneVideo: '/intro.mp4', videoStepIndex: 1 },
      });
      await waitFor(() => expect(scrollers).toHaveLength(1));
      const scroller = scrollers[0];
      expect(scroller.setup.mock.calls[0][0].step).toHaveLength(7);
      expect(container.querySelectorAll(selector)).toHaveLength(7);
      const enter = scroller.onStepEnter.mock.calls[0][0];
      const progress = scroller.onStepProgress.mock.calls[0][0];

      await act(() => enter({ index: 1 }));
      expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
      await act(() => enter({ index: 2 }));
      expect(screen.getByAltText('Image 2')).toHaveAttribute(
        'src',
        '/image-2.jpg'
      );
      expect(screen.getByText(/New York City requires/)).toBeInTheDocument();
      expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
      await act(() => enter({ index: 3 }));
      expect(screen.getByText(/The goal is to help/)).toBeInTheDocument();
      await act(() => enter({ index: 4 }));
      expect(screen.getByText(/A new investigation/)).toBeInTheDocument();
      await act(() => enter({ index: 5 }));
      const firstReveal = screen.getByText(/We found that the theaters/);
      const secondReveal = screen.getByText(
        /leaving residents with disabilities/
      );
      expect(firstReveal).not.toHaveClass('is-visible');
      expect(secondReveal).not.toHaveClass('is-visible');
      await act(() => progress({ index: 5, progress: 0.34 }));
      expect(firstReveal).toHaveClass('is-visible');
      expect(secondReveal).not.toHaveClass('is-visible');
      await act(() => progress({ index: 5, progress: 0.68 }));
      expect(secondReveal).toHaveClass('is-visible');
      await act(() => enter({ index: 6 }));
      expect(
        screen.getByRole('heading', { name: /captions\s*closed/i })
      ).toBeInTheDocument();
      await act(() => enter({ index: 5 }));
      expect(screen.getByText(/We found that the theaters/)).not.toHaveClass(
        'is-visible'
      );
    }
  );

  // The async onMount callback currently prevents Svelte from registering cleanup.
  it.fails(
    'destroys the scroller and restores browser state on unmount',
    async () => {
      vi.stubGlobal('innerWidth', 1024);
      const removeListener = vi.spyOn(window, 'removeEventListener');
      const { unmount } = render(Scrollama, { props: { images } });
      await waitFor(() => expect(scrollers).toHaveLength(1));
      expect(history.scrollRestoration).toBe('manual');
      unmount();
      expect.soft(scrollers[0].destroy).toHaveBeenCalledOnce();
      expect
        .soft(removeListener)
        .toHaveBeenCalledWith('resize', resizeListeners[0]);
      expect.soft(history.scrollRestoration).toBe('auto');
    }
  );
});
