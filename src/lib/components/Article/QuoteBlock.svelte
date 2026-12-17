<!--
@component
QuoteBlock.svelte — Pull quote with optional image

A component that displays a pull quote with an accompanying image.
Image can be positioned left or right via the `imageAlign` prop.
Spans the full width of the article with the same margins as body text.

USAGE EXAMPLE:
<QuoteBlock
  quote="This is a powerful quote from the story."
  attribution="Person Name"
  imageSrc="/photos/example.jpg"
  imageAlt="Description"
  imageAlign="left"
/>
-->
<script>
  import { asset } from '$app/paths';

  let {
    quote = '',
    attribution = '',
    imageSrc = '',
    imageAlt = '',
    imageAlign = 'left', // 'left' or 'right'
  } = $props();

  const resolvedImage = $derived(
    imageSrc && imageSrc.startsWith('/') && !imageSrc.startsWith('//')
      ? asset(imageSrc)
      : imageSrc
  );
</script>

<div class="quote-block" data-align={imageAlign}>
  {#if resolvedImage}
    <div class="quote-block__image-wrapper">
      <img src={resolvedImage} alt={imageAlt} class="quote-block__image" />
    </div>
  {/if}

  <div class="quote-block__text">
    <blockquote class="quote-block__quote">{quote}</blockquote>
    <p class="quote-block__attribution">{attribution}</p>
  </div>
</div>

<style lang="scss">
  @use '../../styles' as *;

  .quote-block {
    width: calc(100% - 48px);
    max-width: 80ch;
    margin: var(--spacing-xl) auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--spacing-lg);
    align-items: center;
  }

  .quote-block[data-align='right'] {
    direction: rtl;
  }

  .quote-block[data-align='right'] > * {
    direction: ltr;
  }

  .quote-block__image-wrapper {
    overflow: hidden;
  }

  .quote-block__image {
    width: 100%;
    height: auto;
    display: block;
  }

  .quote-block__text {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .quote-block__quote {
    font-family: var(--font-display);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-semibold);
    line-height: var(--leading-tight);
    color: var(--color-dark);
    margin: 0;
    padding: 0;
    border: none;
    font-style: normal;
  }

  .quote-block__attribution {
    font-family: var(--font-display);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-normal);
    color: var(--color-medium-gray);
    margin: 0;
  }

  /* Mobile: stack vertically */
  @include mobile {
    .quote-block {
      grid-template-columns: 1fr;
      gap: var(--spacing-md);
    }

    .quote-block[data-align='right'] {
      direction: ltr;
    }

    .quote-block__quote {
      font-size: var(--font-size-xl);
    }
  }
</style>
