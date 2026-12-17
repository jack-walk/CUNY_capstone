<!--
@component
QuoteBlockNoPhoto.svelte — Pull quote without image

A component that displays a pull quote without an accompanying image,
matching the style system of `QuoteBlock` so both feel like a single series.

USAGE EXAMPLE:
<QuoteBlockNoPhoto
  quote="This is a powerful quote from the story."
  attribution="Person Name"
/>
-->
<script>
  let { quote = '', attribution = '' } = $props();
</script>

<div class="quote-block-no-photo">
  <blockquote class="quote-block-no-photo__quote">{quote}</blockquote>
  <p class="quote-block-no-photo__attribution">{attribution}</p>
</div>

<style lang="scss">
  @use '../../styles' as *;

  .quote-block-no-photo {
    width: calc(100% - 48px);
    max-width: 80ch;
    margin: var(--spacing-xl) auto;
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .quote-block-no-photo__quote {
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

  .quote-block-no-photo__attribution {
    font-family: var(--font-display);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-normal);
    color: var(--color-medium-gray);
    margin: 0;
  }

  @include mobile {
    .quote-block-no-photo__quote {
      font-size: var(--font-size-xl);
    }
  }
</style>
