<!--
@component
StoryHeader.svelte — Visual story header adapted from marine-park-trees.

Combines a lead image with headline, subheadline, and byline metadata.
Useful as an intro block below the top hero/nav.
-->
<script>
  import { asset } from '$app/paths';

  let {
    headline,
    subheadline = '',
    byline = '',
    imageSrc = '',
    imageAlt = '',
    imageCredit = '',
    accentText = '',
  } = $props();

  const resolvedImage = $derived(
    imageSrc.startsWith('/') && !imageSrc.startsWith('//')
      ? asset(imageSrc)
      : imageSrc
  );

  const highlightedText = $derived(
    accentText || (headline?.includes('REUTERS') ? 'REUTERS' : 'Reuters')
  );
  const headlineParts = $derived(headline?.split(highlightedText) ?? ['']);
</script>

<div class="story-header-band">
  <header class="story-header">
    {#if resolvedImage}
      <div class="story-header__media">
        <img src={resolvedImage} alt={imageAlt || headline} />
        {#if imageCredit}
          <p class="story-header__credit">({imageCredit})</p>
        {/if}
      </div>
    {/if}

    <div class="story-header__content">
      <h2>
        {#if headlineParts.length > 1}
          {headlineParts[0]}<span class="headline-accent"
            >{highlightedText}</span
          >{headlineParts.slice(1).join(highlightedText)}
        {:else}
          {headline}
        {/if}
      </h2>

      {#if subheadline}
        <p class="subheadline">{subheadline}</p>
      {/if}

      {#if byline}
        <p class="byline">{@html byline}</p>
      {/if}
    </div>
  </header>
</div>

<style lang="scss">
  @use '$lib/styles' as *;

  .story-header-band {
    width: 100%;
    padding-bottom: var(--spacing-xl);
    margin-bottom: var(--spacing-xl);
    background: var(--color-light-gray);
  }

  .story-header {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: 0 auto;
    padding: var(--spacing-lg) 0 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(210px, 24vw, 300px);
    align-items: center;
    column-gap: var(--spacing-lg);
  }

  .story-header__media img {
    width: 100%;
    aspect-ratio: 4 / 3;
    display: block;
    border-width: 4px;
    border-style: outset;
    border-color: #aa8fe0 var(--color-cuny-blue-dark)
      var(--color-cuny-blue-dark) #aa8fe0;
    padding: 5px;
    background: var(--color-white);
    object-fit: cover;
    object-position: 40% center;
  }

  .story-header__media {
    position: relative;
  }

  .story-header__content {
    min-width: 0;
    max-width: 42rem;
    align-self: center;
  }

  h2 {
    margin: 0;
    font-size: clamp(2rem, 3.2vw, 2.55rem);
    line-height: 1.15;
    font-family: var(--font-serif);
    font-weight: 700;
    color: #666666;
  }

  .headline-accent {
    color: #aa8fe0;
  }

  .story-header__credit {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: var(--spacing-xxs);
    color: var(--color-medium-gray);
    font-family: var(--font-sans);
    font-size: var(--font-size-xs);
    font-style: italic;
    line-height: var(--leading-caption);
  }

  .subheadline {
    margin: var(--spacing-sm) 0;
    font-style: italic;
    font-size: var(--font-size-base);
    line-height: 1.35;
    color: var(--color-text);
    font-family: Verdana, sans-serif;
    font-weight: 400;
    text-align: left;
  }

  .byline {
    margin: 0;
    font-size: 14px;
    color: var(--color-text);
    font-family: Verdana, sans-serif;
    font-weight: 400;
  }

  .byline :global(a) {
    color: inherit;
    text-decoration: none;
    text-underline-offset: 2px;
  }

  .byline :global(a:hover),
  .byline :global(a:focus-visible) {
    text-decoration: underline;
    text-decoration-color: #478bb8;
  }

  @media (max-width: 1023px) {
    .story-header {
      grid-template-columns: 1fr;
      gap: var(--spacing-md);
      width: min(100% - (var(--spacing-sm) * 2), var(--max-width-narrative));
      padding: var(--spacing-md) 0 0;
      margin-top: var(--spacing-sm);
    }

    .story-header-band {
      padding-bottom: var(--spacing-lg);
      margin-bottom: var(--spacing-md);
    }

    .story-header__credit {
      position: static;
      margin-top: var(--spacing-xs);
      margin-bottom: 0;
    }

    .story-header__content {
      margin-top: var(--spacing-xs);
    }

    h2 {
      font-size: 30px;
    }

    .subheadline {
      font-size: 16px;
      margin-top: var(--spacing-md);
      margin-bottom: var(--spacing-md);
    }

    .byline {
      font-size: 13px;
    }
  }
</style>
