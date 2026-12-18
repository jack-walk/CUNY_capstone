<!-- @component
Scrollama intro with 4 finite steps.
No fixed overlay lock; section ends cleanly and article content appears next. -->
<script>
  import { base } from '$app/paths';
  import { onMount } from 'svelte';

  let { images = [], stepOneVideo = '', videoStepIndex = 0 } = $props();

  const MOBILE_BREAKPOINT = 768;

  let scroller;
  let scrollyElement = $state();
  let scrollyMobileElement = $state();
  let activeStepIndex = $state(0);
  let finalCaptionRevealLevel = $state(0);
  let isMobile = $state(false);
  let desktopVideoElement = $state();
  let mobileVideoElement = $state();

  const finalCaptionStageIndex = $derived(Math.max(0, images.length - 2));

  function resolveImageSrc(src) {
    if (!src) return '';
    if (/^https?:\/\//.test(src)) return src;
    return `${base}${src.startsWith('/') ? '' : '/'}${src}`;
  }

  function handleStepEnter({ index }) {
    activeStepIndex = index;

    if (index === videoStepIndex && stepOneVideo) {
      restartStageOneVideo();
    } else {
      pauseStageOneVideo();
    }

    if (index !== finalCaptionStageIndex) {
      finalCaptionRevealLevel = 0;
    }
  }

  function handleStepProgress({ index, progress }) {
    if (index !== finalCaptionStageIndex) return;

    if (progress < 0.34) {
      finalCaptionRevealLevel = 0;
      return;
    }

    if (progress < 0.68) {
      finalCaptionRevealLevel = 1;
      return;
    }

    finalCaptionRevealLevel = 2;
  }

  function getDesktopImage() {
    return images[activeStepIndex]?.src || images[0]?.src;
  }

  function getDesktopAlt() {
    return images[activeStepIndex]?.alt || 'Scroll image';
  }

  function getCaptionStage() {
    if (activeStepIndex >= 2 && activeStepIndex <= 5) {
      return activeStepIndex - 1;
    }

    return 0;
  }

  function restartStageOneVideo() {
    const video = isMobile ? mobileVideoElement : desktopVideoElement;
    if (!video) return;

    video.currentTime = 0;
    video.playbackRate = 1;
    video.play().catch(() => {
      // ignore autoplay promise errors
    });
  }

  function handleVideoTimeUpdate(event) {
    const video = event.currentTarget;
    if (!video?.duration || !Number.isFinite(video.duration)) return;

    const progress = video.currentTime / video.duration;
    video.playbackRate = progress >= 0.72 ? 1.65 : 1;
  }

  function pauseStageOneVideo() {
    desktopVideoElement?.pause();
    mobileVideoElement?.pause();
  }

  $effect(() => {
    if (!stepOneVideo) return;

    if (activeStepIndex !== videoStepIndex) {
      pauseStageOneVideo();
    }
  });

  onMount(async () => {
    const previousScrollRestoration =
      'scrollRestoration' in history ? history.scrollRestoration : undefined;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    activeStepIndex = 0;

    const { default: Scrollama } = await import('scrollama');

    const getStepElements = () => {
      if (isMobile && scrollyMobileElement) {
        return scrollyMobileElement.querySelectorAll('.scrolly-mobile-step');
      }

      if (!isMobile && scrollyElement) {
        return scrollyElement.querySelectorAll('.scrolly-step');
      }

      return [];
    };

    const setupScroller = () => {
      if (scroller) return;

      const steps = getStepElements();
      if (!steps.length) return;

      scroller = Scrollama();
      scroller
        .setup({
          step: steps,
          offset: 0.35,
          progress: true,
        })
        .onStepEnter(handleStepEnter)
        .onStepProgress(handleStepProgress);
    };

    const destroyScroller = () => {
      scroller?.destroy();
      scroller = undefined;
    };

    const checkMobile = () => {
      const nextIsMobile = window.innerWidth < MOBILE_BREAKPOINT;

      if (nextIsMobile !== isMobile) {
        isMobile = nextIsMobile;
        activeStepIndex = 0;

        destroyScroller();
        queueMicrotask(setupScroller);

        return;
      }

      scroller?.resize();
    };

    isMobile = window.innerWidth < MOBILE_BREAKPOINT;
    queueMicrotask(setupScroller);

    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
      destroyScroller();

      if ('scrollRestoration' in history && previousScrollRestoration) {
        history.scrollRestoration = previousScrollRestoration;
      }
    };
  });
</script>

{#if isMobile}
  <section bind:this={scrollyMobileElement} class="scrolly-mobile">
    <div class="scrolly-mobile__panel">
      {#if images.length > 0}
        <img
          src={resolveImageSrc(getDesktopImage())}
          alt={getDesktopAlt()}
          class="scrolly-mobile__image scrolly-mobile__image--still"
          class:is-visible={activeStepIndex !== videoStepIndex || !stepOneVideo}
        />
      {/if}

      {#if stepOneVideo}
        <video
          bind:this={mobileVideoElement}
          class="scrolly-mobile__image scrolly-mobile__image--video"
          class:is-visible={activeStepIndex === videoStepIndex}
          src={resolveImageSrc(stepOneVideo)}
          ontimeupdate={handleVideoTimeUpdate}
          muted
          playsinline
          preload="auto"
          poster={resolveImageSrc(images[1]?.src || images[0]?.src || '')}
        ></video>
      {/if}

      {#if activeStepIndex === images.length - 1}
        <div class="scrolly-final-caption">
          <h2>CAPTIONS<br />CLOSED</h2>
          <p>
            A capstone project from the Craig Newmark<br />
            Graduate School of Journalism at CUNY.
          </p>
        </div>
      {:else if getCaptionStage()}
        {#key activeStepIndex}
          <div class="scrolly-caption scrolly-caption--animated">
            {#if getCaptionStage() === 1}
              <p>
                New York City requires its movie theaters to provide on-screen captions for
                some screenings.
              </p>
            {:else if getCaptionStage() === 2}
              <p>
                The goal is to help Deaf and hard of hearing residents enjoy the movies.
              </p>
            {:else if getCaptionStage() === 3}
              <p>
                A new investigation out of the City University of New York set out to track
                whether theaters are following the law.
              </p>
            {:else if getCaptionStage() === 4}
              <p>
                We monitored showtime data for 27 theaters over 4 weeks.
                <span class="caption-reveal" class:is-visible={finalCaptionRevealLevel >= 1}>
                  We found that the theaters frequently failed to meet the law,
                </span>
                <span class="caption-reveal" class:is-visible={finalCaptionRevealLevel >= 2}>
                  leaving residents with disabilities with far fewer options.
                </span>
              </p>
            {/if}
          </div>
        {/key}
      {/if}
    </div>

    <div class="scrolly-mobile__steps">
      {#each images as image, i (`${image?.src || 'step'}-${i}`)}
        <div
          class="scrolly-mobile-step"
          class:scrolly-mobile-step--video={i === videoStepIndex}
          class:scrolly-mobile-step--final-caption={i === images.length - 2}
          class:scrolly-mobile-step--title={i === images.length - 1}
          class:scrolly-mobile-step--last={i === images.length - 1}
          data-step={i + 1}
        ></div>
      {/each}
    </div>
  </section>
{:else}
  <section bind:this={scrollyElement} class="scrolly">
    <div class="scrolly__graphic">
      {#if images.length > 0}
        <img
          src={resolveImageSrc(getDesktopImage())}
          alt={getDesktopAlt()}
          class="scrolly__image scrolly__image--still"
          class:is-visible={activeStepIndex !== videoStepIndex || !stepOneVideo}
        />
      {/if}

      {#if stepOneVideo}
        <video
          bind:this={desktopVideoElement}
          class="scrolly__image scrolly__image--video"
          class:is-visible={activeStepIndex === videoStepIndex}
          src={resolveImageSrc(stepOneVideo)}
          ontimeupdate={handleVideoTimeUpdate}
          muted
          playsinline
          preload="auto"
          poster={resolveImageSrc(images[1]?.src || images[0]?.src || '')}
        ></video>
      {/if}

      {#if activeStepIndex === images.length - 1}
        <div class="scrolly-final-caption">
          <h2>CAPTIONS<br />CLOSED</h2>
          <p>
            A capstone project from the Craig Newmark<br />
            Graduate School of Journalism at CUNY.
          </p>
        </div>
      {:else if getCaptionStage()}
        {#key activeStepIndex}
          <div class="scrolly-caption scrolly-caption--animated">
            {#if getCaptionStage() === 1}
              <p>
                New York City requires its movie theaters to provide on-screen captions for
                some screenings.
              </p>
            {:else if getCaptionStage() === 2}
              <p>
                The goal is to help Deaf and hard of hearing residents enjoy the movies.
              </p>
            {:else if getCaptionStage() === 3}
              <p>
                A new investigation out of the City University of New York set out to track
                whether theaters are following the law.
              </p>
            {:else if getCaptionStage() === 4}
              <p>
                We monitored showtime data for 27 theaters over 4 weeks.
                <span class="caption-reveal" class:is-visible={finalCaptionRevealLevel >= 1}>
                  We found that the theaters frequently failed to meet the law,
                </span>
                <span class="caption-reveal" class:is-visible={finalCaptionRevealLevel >= 2}>
                  leaving residents with disabilities with far fewer options.
                </span>
              </p>
            {/if}
          </div>
        {/key}
      {/if}
    </div>

    <div class="scrolly__steps">
      {#each images as image, i (`${image?.src || 'step'}-${i}`)}
        <div
          class="scrolly-step"
          class:scrolly-step--video={i === videoStepIndex}
          class:scrolly-step--final-caption={i === images.length - 2}
          class:scrolly-step--title={i === images.length - 1}
          data-step={i + 1}
        ></div>
      {/each}
    </div>
  </section>
{/if}

<style lang="scss">
  @use '$lib/styles' as *;

  .scrolly {
    position: relative;
    width: 100%;
    margin-bottom: var(--spacing-xxl);
  }

  .scrolly__graphic {
    position: sticky;
    top: 0;
    width: 100%;
    height: 100vh;
    z-index: 1;
    background: #000;
  }

  .scrolly__image {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
  }

  .scrolly__image.is-visible {
    opacity: 1;
  }

  .scrolly__steps {
    position: relative;
    z-index: 2;
    margin-top: -100vh;
  }

  .scrolly-step {
    height: 100vh;
    width: 100%;
    background: transparent;
  }

  .scrolly-step--video {
    height: 200vh;
  }

  .scrolly-step--final-caption {
    height: 200vh;
  }

  .scrolly-step--title {
    height: 200vh;
  }

  .scrolly-mobile {
    position: relative;
    width: 100%;
    margin-bottom: var(--spacing-xxl);
  }

  .scrolly-mobile__panel {
    position: sticky;
    top: 0;
    width: 100%;
    height: 100vh;
    background: #000;
    display: block;
    padding: 0;
    z-index: 1;
  }

  .scrolly-mobile__image {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
  }

  .scrolly-mobile__image.is-visible {
    opacity: 1;
  }

  .scrolly-mobile__steps {
    position: relative;
    margin-top: -100vh;
    z-index: 2;
  }

  .scrolly-mobile-step {
    height: 100vh;
    width: 100%;
    background: transparent;
  }

  .scrolly-mobile-step--video {
    height: 200vh;
  }

  .scrolly-mobile-step--final-caption {
    height: 200vh;
  }

  .scrolly-mobile-step--title {
    height: 200vh;
  }

  .scrolly-mobile-step--last {
    height: 200vh;
  }

  .scrolly-caption {
    position: absolute;
    left: 50%;
    bottom: 11vh;
    transform: translateX(-50%);
    width: min(88%, 960px);
    margin: 0;
    text-align: center;
    color: #000;
    font-family: Helvetica, Arial, sans-serif;
    font-style: italic;
    font-weight: 700;
    font-size: clamp(1.15rem, 2.15vw, 1.8rem);
    line-height: 1.35;
    text-shadow:
      0 2px 6px rgba(255, 255, 255, 0.9),
      0 0 2px rgba(255, 255, 255, 0.95);
    z-index: 4;
    pointer-events: none;

    p {
      margin: 0;
    }

    p + p {
      margin-top: 0.45em;
    }
  }

  .scrolly-caption--animated {
    animation: caption-glitch-in 420ms steps(8, end) 1;
  }

  .caption-reveal {
    display: inline;
    opacity: 0;
    transition: opacity 180ms ease-out;
  }

  .caption-reveal.is-visible {
    opacity: 1;
  }

  .scrolly-final-caption {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: min(80vw, 1200px);
    z-index: 5;
    pointer-events: none;
    animation: title-card-fade-in 500ms ease-out 1;

    h2 {
      margin: 0;
      color: rgba(99, 26, 30, 0.92);
      font-family: 'Craze', 'Montserrat', Arial, sans-serif;
      font-weight: 400;
      font-size: clamp(3rem, 10vw, 10rem);
      line-height: 0.88;
      letter-spacing: 0.01em;
      text-align: center;
      text-shadow:
        0 1px 2px rgba(0, 0, 0, 0.14),
        0 0 1px rgba(255, 255, 255, 0.2);
    }

    p {
      margin: var(--spacing-sm) 0 0;
      color: rgba(0, 0, 0, 0.82);
      font-family: 'Montserrat', Arial, sans-serif;
      font-size: clamp(1rem, 2.2vw, 1.8rem);
      line-height: 1.25;
      text-align: center;
    }
  }

  @keyframes caption-glitch-in {
    0% {
      transform: translateX(calc(-50% - 10px));
      filter: blur(1.5px);
      opacity: 0;
    }
    35% {
      transform: translateX(calc(-50% + 8px));
      filter: blur(0.8px);
      opacity: 0.85;
    }
    68% {
      transform: translateX(calc(-50% - 3px));
      filter: blur(0.35px);
      opacity: 0.95;
    }
    100% {
      transform: translateX(-50%);
      filter: blur(0);
      opacity: 1;
    }
  }

  @keyframes title-card-fade-in {
    from {
      opacity: 0;
      transform: translate(-50%, -50%) translateY(14px);
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%) translateY(0);
    }
  }

</style>
