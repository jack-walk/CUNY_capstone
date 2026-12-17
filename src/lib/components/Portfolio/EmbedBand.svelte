<!--
@component
EmbedBand.svelte — Wide content band for charts/maps/interactive embeds.

Renders either an iframe (via `source`) or custom slotted content.
-->
<script>
  import { asset } from '$app/paths';

  let {
    title = '',
    source = '',
    caption = '',
    credit = '',
    ratio = '16 / 9',
    children,
  } = $props();

  const resolvedSource = $derived(
    source.startsWith('/') && !source.startsWith('//') ? asset(source) : source
  );
</script>

<section class="embed-band" aria-label={title || 'Embedded graphic'}>
  <div class="embed-shell">
    {#if title}
      <h2>{title}</h2>
    {/if}

    <div class="embed-frame" style={`--embed-ratio: ${ratio};`}>
      {#if resolvedSource}
        <iframe
          src={resolvedSource}
          title={title || 'Embedded graphic'}
          loading="lazy"
        ></iframe>
      {:else}
        <div class="embed-slot">
          {#if children}
            {@render children()}
          {/if}
        </div>
      {/if}
    </div>

    {#if caption || credit}
      <p class="caption">
        {caption}
        {#if caption && credit}
          <span> · </span>
        {/if}
        {#if credit}
          <span class="credit">{credit}</span>
        {/if}
      </p>
    {/if}
  </div>
</section>

<style lang="scss">
  @use '$lib/styles' as *;

  .embed-band {
    width: 100%;
    margin: var(--spacing-lg) 0 var(--spacing-xl);
  }

  .embed-shell {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-hero));
    margin: 0 auto;
  }

  h2 {
    font-size: var(--font-size-sm);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wider);
    font-family: var(--font-sans);
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--spacing-xs);
  }

  .embed-frame {
    width: 100%;
    border: var(--border-width-thin) solid var(--color-border);
    background: var(--color-white);
  }

  iframe,
  .embed-slot {
    display: block;
    width: 100%;
    aspect-ratio: var(--embed-ratio);
    min-height: var(--embed-min-height);
    border: 0;
  }

  .embed-slot {
    display: grid;
    place-items: center;
    background: var(--color-light-gray);
    color: var(--color-medium-gray);
    padding: var(--spacing-lg);
    text-align: center;
    font-size: var(--font-size-sm);
  }

  .embed-slot :global(video) {
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: var(--color-black);
  }

  .caption {
    margin-top: var(--spacing-xs);
    margin-bottom: 0;
    font-size: var(--font-size-sm);
    color: var(--color-medium-gray);
  }

  .credit {
    font-style: italic;
  }

  @include mobile {
    iframe,
    .embed-slot {
      min-height: 260px;
    }
  }
</style>
