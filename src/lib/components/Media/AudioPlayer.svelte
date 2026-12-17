<!--
@component
AudioPlayer.svelte — A compact audio story card.

Places optional artwork beside a segment title and native audio controls.
Supports local files in static/ and external audio URLs.
-->
<script>
  import { asset } from '$app/paths';

  let {
    src,
    title = 'Audio recording',
    imageSrc = '',
    imageAlt = '',
    imageCredit = '',
    imagePlaceholder = false,
    caption = '',
    preload = 'metadata',
    download = false,
    autoplay = false,
    loop = false,
  } = $props();

  const resolvedSrc = $derived(
    src?.startsWith('/') && !src.startsWith('//') ? asset(src) : src
  );
  const resolvedImageSrc = $derived(
    imageSrc?.startsWith('/') && !imageSrc.startsWith('//')
      ? asset(imageSrc)
      : imageSrc
  );
</script>

<figure class="audio-player">
  <div
    class="audio-player__card"
    class:audio-player__card--with-artwork={resolvedImageSrc ||
      imagePlaceholder}
  >
    {#if resolvedImageSrc}
      <div class="audio-player__artwork">
        <img
          class="audio-player__image"
          src={resolvedImageSrc}
          alt={imageAlt || `Artwork for ${title}`}
        />
        {#if imageCredit}
          <span class="audio-player__credit">({imageCredit})</span>
        {/if}
      </div>
    {:else if imagePlaceholder}
      <div class="audio-player__artwork">
        <div
          class="audio-player__image audio-player__image-placeholder"
          role="img"
          aria-label="Artwork placeholder"
        ></div>
      </div>
    {/if}

    <div class="audio-player__content">
      <div class="audio-player__heading">
        <p class="audio-player__title">{title}</p>
        {#if download && resolvedSrc}
          <a href={resolvedSrc} download>Download audio</a>
        {/if}
      </div>

      {#if resolvedSrc}
        <audio controls {preload} {autoplay} {loop} aria-label={title}>
          <source src={resolvedSrc} />
          Your browser does not support the audio element.
        </audio>
      {:else}
        <audio
          class="audio-player__placeholder"
          controls
          aria-label={`${title} audio placeholder`}
          aria-disabled="true"
        ></audio>
      {/if}
    </div>
  </div>

  {#if caption}
    <figcaption>{caption}</figcaption>
  {/if}
</figure>

<style lang="scss">
  @use '$lib/styles' as *;

  .audio-player {
    width: min(100%, var(--max-width-narrative));
    margin: var(--spacing-md) auto;
  }

  .audio-player__card {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: var(--spacing-md);
    padding: var(--spacing-sm);
    border: var(--border-width-thin) solid var(--color-border);
    border-radius: var(--border-radius-sm);
    background: var(--color-light-gray);
  }

  .audio-player__card--with-artwork {
    grid-template-columns: clamp(6rem, 20vw, 8.5rem) minmax(0, 1fr);
    gap: var(--spacing-sm);
  }

  .audio-player__card:not(:has(.audio-player__image)) {
    grid-template-columns: minmax(0, 1fr);
  }

  .audio-player__image {
    width: 100%;
    aspect-ratio: 1;
    display: block;
    border-radius: var(--border-radius-sm);
    object-fit: cover;
  }

  .audio-player__image-placeholder {
    border: var(--border-width-thin) dashed var(--color-medium-gray);
    background: var(--color-white);
  }

  .audio-player__artwork {
    min-width: 0;
  }

  .audio-player__credit {
    display: block;
    margin-top: var(--spacing-xxs);
    color: var(--color-medium-gray);
    font-family: var(--font-sans);
    font-size: 0.625rem;
    font-style: italic;
    line-height: var(--leading-caption);
    text-align: center;
  }

  .audio-player__content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-self: center;
    gap: var(--spacing-xs);
    padding-top: var(--spacing-xxs);
    min-width: 0;
    width: 100%;
  }

  .audio-player__heading {
    display: flex;
    align-items: baseline;
    justify-content: flex-start;
    gap: var(--spacing-sm);
    margin: 0;
    padding-left: 1.25rem;
  }

  .audio-player__title {
    margin: 0;
    font-family: var(--font-serif);
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-medium);
    line-height: var(--leading-snug);
    text-align: left;
  }

  a {
    color: var(--color-text);
    font-size: var(--font-size-xs);
  }

  audio {
    display: block;
    width: 100%;
    height: 3.375rem;
  }

  .audio-player__placeholder {
    opacity: var(--opacity-hover-faint);
    filter: grayscale(1);
  }

  figcaption {
    margin-top: var(--spacing-xs);
    color: var(--color-medium-gray);
    font-size: var(--font-size-xs);
    line-height: var(--leading-caption);
  }

  @include mobile {
    .audio-player {
      margin: var(--spacing-md) auto var(--spacing-lg);
    }

    .audio-player__card,
    .audio-player__card--with-artwork {
      grid-template-columns: minmax(0, 1fr);
      gap: var(--spacing-sm);
    }

    .audio-player__credit {
      text-align: left;
    }

    .audio-player__content {
      gap: var(--spacing-sm);
      padding-top: var(--spacing-xxs);
    }

    .audio-player__heading {
      align-items: flex-start;
      flex-direction: column;
      gap: var(--spacing-xxs);
      padding-left: 0;
    }
  }
</style>
