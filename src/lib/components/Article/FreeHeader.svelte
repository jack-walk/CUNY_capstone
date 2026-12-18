<!--
@component
FreeHeader.svelte — Article header with large image and content sections

Displays a large image (wider than body, not full-width),
then content sections (subtitle, byline/date) with body-width margins.

USAGE EXAMPLE:
<FreeHeader
  imageSrc="/photos/hero.jpg"
  imageAlt="Hero image"
  imageCaption="Photo caption goes here"
  imageCredit="Photographer"
  subtitle="Article subtitle"
  byline="By Jane Smith | December 15, 2026"
/>
-->
<script>
  import { asset } from '$app/paths';

  let {
    imageSrc = '',
    imageAlt = '',
    imageCaption = '',
    subtitle = '',
    byline = '',
    imageCredit = '',
  } = $props();

  const resolvedImage = $derived(
    imageSrc && imageSrc.startsWith('/') && !imageSrc.startsWith('//')
      ? asset(imageSrc)
      : imageSrc
  );
</script>

<header class="free-header">
  {#if subtitle}
    <div class="free-header__content">
      <div class="free-header__subtitle-section">
        <p class="free-header__subtitle">{@html subtitle}</p>
      </div>
    </div>
  {/if}

  <!-- Large hero image (wider than body) -->
  {#if resolvedImage}
    <figure class="free-header__figure">
      <img src={resolvedImage} alt={imageAlt} class="free-header__image" />
      {#if imageCaption || imageCredit}
        <figcaption class="free-header__image-caption">
          {#if imageCaption}
            <span>{imageCaption}</span>
          {/if}
          {#if imageCredit}
            <span class="image-credit">
              {imageCredit}
            </span>
          {/if}
        </figcaption>
      {/if}
    </figure>
  {/if}

  {#if byline}
    <div class="free-header__content">
      <div class="free-header__byline-section">
        <p class="free-header__byline">{@html byline}</p>
      </div>
    </div>
  {/if}
</header>

<style lang="scss">
  @use '../../styles' as *;

  .free-header {
    margin-top: var(--spacing-xxl);
    margin-bottom: var(--spacing-xl);
  }

  /* Large hero image: wider than body but not full-width */
  .free-header__figure {
    width: calc(100% - 48px);
    max-width: 80ch;
    margin: 0 auto 0 auto;
    padding: 10px 0 0 0;
  }

  .free-header__image {
    width: 100%;
    height: auto;
    display: block;
  }

  .free-header__image-caption {
    font-family: Georgia, serif;
    font-size: 14px;
    color: #555;
    line-height: 1.5;
    margin: 8px 0 0 0;
    padding: 0;
  }

  .image-credit {
    font-style: italic;
    font-weight: normal;
    margin-left: 0.25em;
  }

  /* Content sections align to the hero photo edges */
  .free-header__content {
    width: calc(100% - 48px);
    max-width: 80ch;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .free-header__subtitle-section {
    margin: 0 0 1.5rem 0;
    padding: 0;
  }

  .free-header__subtitle {
    font-family: Montserrat, sans-serif;
    font-size: 32px;
    font-weight: 400;
    line-height: 1.2;
    color: #222;
    margin: 0;
    padding: 0;
  }

  .free-header__byline-section {
    margin: 1rem 0 0 0;
    padding: 0;
  }

  .free-header__byline {
    font-family: Montserrat, sans-serif;
    font-size: 12px;
    color: #666;
    margin: 0;
    padding: 0;
    letter-spacing: 0.05em;
    line-height: 1.6;
  }

  .free-header__byline :global(a) {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  .free-header__byline :global(a:hover),
  .free-header__byline :global(a:focus-visible) {
    color: #222;
  }
</style>
