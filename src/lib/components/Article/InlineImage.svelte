<!--
@component
InlineImage.svelte — Full-width article image with caption and credit

Displays an image that spans the same width as article body content.
Includes caption and credit information styled consistently.

USAGE EXAMPLE:
<InlineImage
  src="/photos/example.jpg"
  alt="Description"
  caption="Photo caption goes here"
  credit="Photographer Name"
/>
-->
<script>
  import { asset } from '$app/paths';

  let { src = '', alt = '', caption = '', credit = '' } = $props();

  const resolvedImage = $derived(
    src && src.startsWith('/') && !src.startsWith('//') ? asset(src) : src
  );
</script>

<div class="inline-image-container">
  <figure class="inline-image-figure">
    {#if resolvedImage}
      <img src={resolvedImage} {alt} class="inline-image" />
    {/if}

    {#if caption || credit}
      <figcaption class="inline-image-caption">
        {#if caption}
          <span class="caption-text">{caption}</span>
        {/if}
        {#if credit}
          <span class="caption-credit">
            {credit}
          </span>
        {/if}
      </figcaption>
    {/if}
  </figure>
</div>

<style lang="scss">
  @use '../../styles' as *;

  .inline-image-container {
    width: calc(100% - 48px);
    max-width: 80ch;
    margin: var(--spacing-xl) auto;
  }

  .inline-image-figure {
    margin: 0;
    padding: 0;
  }

  .inline-image {
    width: 100%;
    height: auto;
    display: block;
    margin-bottom: var(--spacing-xs);
  }

  .inline-image-caption {
    font-family: Georgia, serif;
    font-size: 14px;
    color: #555;
    line-height: 1.5;
    margin: 0;
    padding: 0;
  }

  .caption-text {
    font-weight: normal;
  }

  .caption-credit {
    font-style: italic;
    font-weight: normal;
    margin-left: 0.25em;
  }

  @include tablet {
    .inline-image-caption {
      font-size: var(--font-size-base);
    }
  }
</style>
