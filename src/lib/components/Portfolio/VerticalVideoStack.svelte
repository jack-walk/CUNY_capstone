<!--
@component
VerticalVideoStack.svelte — Phone-shaped vertical videos beside narrative text.

Places a narrow stack of portrait videos in the left-side whitespace while
keeping article text in the right narrative rail.
-->
<script>
  import { asset } from '$app/paths';
  import { base } from '$app/paths';

  let {
    videos = [], // [{ src, title, poster, embed, image, caption, ratio }]
    src = '',
    title = '',
    poster = '',
    embed = false,
    image = false,
    href = '',
    caption = '',
    credit = '',
    ratio = '',
    cover = true,
    lightFrame = false,
    darkFrame = false,
    overlayMedia = false,
    mediaTopOffset = '0.5rem',
    children,
  } = $props();

  const resolvedVideos = $derived(
    videos.length > 0
      ? videos
      : src
        ? [
            {
              src,
              title,
              poster,
              embed,
              image,
              href,
              caption,
              credit,
              ratio,
              cover,
              lightFrame,
              darkFrame,
            },
          ]
        : []
  );

  const hasContent = $derived(Boolean(children));

  function resolveVideoSrc(src = '') {
    if (!src) return '';

    if (src.startsWith('http://') || src.startsWith('https://')) {
      return src;
    }

    if (base && src.startsWith(`${base}/`)) {
      return src;
    }

    if (src.startsWith('/') && !src.startsWith('//')) {
      return asset(src);
    }

    return src;
  }

  function resolveVideoPlaybackSrc(video) {
    const resolved = resolveVideoSrc(video.src);
    if (!resolved) return '';
    if (!video.poster && !resolved.includes('#')) {
      return `${resolved}#t=0.001`;
    }
    return resolved;
  }

  function handleLoadedMetadata(event, explicitRatio) {
    if (explicitRatio) return;
    const videoEl = event.currentTarget;
    if (videoEl?.videoWidth && videoEl?.videoHeight) {
      videoEl
        .closest('.video-frame')
        ?.style.setProperty(
          '--video-ratio',
          `${videoEl.videoWidth} / ${videoEl.videoHeight}`
        );
    }
  }
</script>

<section
  class="video-stack-rail"
  data-has-content={hasContent}
  data-overlay-media={overlayMedia}
  style={`--media-top-offset: ${mediaTopOffset};`}
  aria-label="Vertical video highlights"
>
  <aside class="video-stack" aria-label="Featured videos">
    {#each resolvedVideos as video, i (video.src ?? i)}
      <figure class="video-card">
        <div
          class="video-frame"
          class:video-frame--image={video.image}
          class:video-frame--light={video.lightFrame}
          class:video-frame--dark={video.darkFrame}
          class:video-frame--cover={video.cover}
          style={`--video-ratio: ${video.ratio || '9 / 16'};`}
        >
          {#if video.embed}
            <iframe
              src={resolveVideoSrc(video.src)}
              title={video.title || `Video ${i + 1}`}
              loading="lazy"
              allowfullscreen
            ></iframe>
          {:else if video.image}
            {#if video.href}
              <a
                class="media-link"
                href={video.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={video.title || 'Open linked media'}
              >
                <img src={resolveVideoSrc(video.src)} alt={video.title || ''} />
              </a>
            {:else}
              <img src={resolveVideoSrc(video.src)} alt={video.title || ''} />
            {/if}
          {:else}
            <video
              controls
              preload="auto"
              playsinline
              poster={video.poster ? resolveVideoSrc(video.poster) : undefined}
              title={video.title || `Video ${i + 1}`}
              onloadedmetadata={(e) => handleLoadedMetadata(e, video.ratio)}
            >
              <source src={resolveVideoPlaybackSrc(video)} type="video/mp4" />
              Your browser does not support this video.
            </video>
          {/if}
        </div>
        {#if video.caption || video.credit}
          <figcaption class="video-meta">
            {#if video.caption}
              <span class="video-caption">{video.caption}</span>
            {/if}
            {#if video.credit}
              <span class="video-credit">({video.credit})</span>
            {/if}
          </figcaption>
        {/if}
      </figure>
    {/each}
  </aside>

  {#if hasContent}
    <div class="video-stack-rail__content">
      {@render children?.()}
    </div>
  {/if}
</section>

<style lang="scss">
  @use '$lib/styles' as *;

  .video-stack-rail {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: var(--spacing-md) auto;
    padding-bottom: 0;
    display: block;
  }

  .video-stack-rail[data-has-content='false'] {
    width: auto;
    margin: 0;
    float: left;
    margin: var(--media-top-offset) var(--spacing-lg) var(--spacing-sm) 0;
  }

  .video-stack-rail[data-has-content='true'] {
    display: block;
    padding-right: var(--narrative-desktop-offset);
  }

  .video-stack-rail[data-has-content='true']::after {
    content: '';
    display: table;
    clear: both;
  }

  .video-stack-rail[data-overlay-media='true'] {
    display: block;
    position: relative;
  }

  .video-stack {
    width: clamp(210px, 24vw, 300px);
    display: grid;
    gap: var(--spacing-md);
    align-self: flex-start;
  }

  .video-stack-rail[data-has-content='true']:not([data-overlay-media='true'])
    .video-stack {
    float: left;
    margin: var(--media-top-offset) var(--spacing-lg) var(--spacing-sm) 0;
  }

  .video-stack-rail[data-overlay-media='true'] .video-stack {
    position: absolute;
    top: 0;
    left: 0;
  }

  .video-card {
    margin: 0;
    width: 100%;
  }

  .video-frame {
    width: 100%;
    aspect-ratio: var(--video-ratio, 9 / 16);
    border: 1px solid
      color-mix(in srgb, var(--color-medium-gray) 30%, var(--color-white));
    border-radius: 16px;
    background: transparent;
    overflow: hidden;
  }

  .video-frame--image {
    aspect-ratio: auto;
    border: 0;
    background: transparent;
    border-radius: 16px;
    overflow: hidden;
  }

  .video-frame--light {
    background: var(--color-white);
  }

  .video-frame--dark {
    background: #000000;
  }

  .video-card video,
  .video-card iframe,
  .video-card img {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
    object-fit: contain;
  }

  .video-frame--cover video,
  .video-frame--cover iframe,
  .video-frame--cover img {
    object-fit: cover;
  }

  .video-card video:fullscreen,
  .video-card video:-webkit-full-screen {
    object-fit: contain;
  }

  .video-frame--dark video,
  .video-frame--dark iframe,
  .video-frame--dark img {
    background: #000000;
  }

  .video-card img {
    object-fit: contain;
  }

  .media-link {
    display: block;
  }

  .media-link:focus-visible {
    outline: 2px solid #478bb8;
    outline-offset: 2px;
  }

  .video-frame--image img {
    height: auto;
  }

  figcaption {
    margin-top: var(--spacing-xxs);
    color: var(--color-medium-gray);
    font-size: var(--font-size-xs);
    line-height: var(--leading-caption);
    opacity: var(--opacity-hover-faint);
  }

  .video-meta {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--spacing-xxs);
  }

  .video-credit {
    font-size: var(--font-size-xs);
    font-style: italic;
  }

  .video-stack-rail__content {
    width: 100%;
    min-width: 0;
    padding-top: 0;
  }

  .video-stack-rail[data-overlay-media='true'] .video-stack-rail__content {
    width: min(100%, var(--max-width-narrative));
    margin-left: auto;
    margin-right: 0;
  }

  @media (max-width: 1200px) {
    .video-stack-rail[data-has-content='true'] {
      display: block;
    }

    .video-stack-rail {
      width: min(100% - (var(--spacing-sm) * 2), var(--max-width-narrative));
      margin-top: var(--spacing-sm);
      margin-bottom: var(--spacing-md);
      margin-left: auto;
      margin-right: auto;
      display: block;
      padding-right: 0;
    }

    .video-stack {
      position: static;
      width: min(100%, 300px);
      margin: 0 auto var(--spacing-sm);
      grid-template-columns: 1fr;
      gap: var(--spacing-md);
    }

    .video-stack-rail[data-has-content='true']:not([data-overlay-media='true'])
      .video-stack,
    .video-stack-rail[data-has-content='false'] {
      float: none;
      margin: 0 auto var(--spacing-sm);
    }

    .video-stack-rail[data-overlay-media='true'] .video-stack {
      position: static;
    }

    .video-frame {
      border-radius: 12px;
    }

    .video-card video,
    .video-card iframe,
    .video-card img {
      height: 100%;
      border-radius: 12px;
    }

    .video-frame--image img {
      height: auto;
    }

    .video-stack-rail__content {
      width: 100%;
      align-self: stretch;
      margin-left: 0;
      margin-right: 0;
      padding-top: var(--spacing-xs);
      clear: both;
    }

    .video-stack-rail[data-overlay-media='true'] .video-stack-rail__content {
      width: 100%;
      margin-left: 0;
      margin-right: 0;
    }
  }
</style>
