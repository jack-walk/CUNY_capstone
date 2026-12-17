<!--
@component
WorkSamplesGrid.svelte — Responsive cards for showcasing additional work.

Each card supports title, outlet, description, and optional link.
-->
<script>
  import { base } from '$app/paths';

  let { sectionTitle = 'More work samples', items = [] } = $props();

  function resolveHref(href) {
    if (!href) return '';
    if (href.startsWith('/') && !href.startsWith('//')) {
      return `${base}${href}`;
    }
    return href;
  }
</script>

<section class="work-samples" aria-label={sectionTitle}>
  <h2>{sectionTitle}</h2>
  <div class="sample-grid" class:sample-grid--two={items.length > 1}>
    {#each items as item, i (i)}
      {#if item.href}
        <a
          class="sample-card sample-card--link"
          href={resolveHref(item.href)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read ${item.title}`}
        >
          {#if item.outlet}
            <p class="outlet">{item.outlet}</p>
          {/if}

          <h3>{item.title}</h3>

          {#if item.description}
            <p class="description">{item.description}</p>
          {/if}
        </a>
      {:else}
        <article class="sample-card">
          {#if item.outlet}
            <p class="outlet">{item.outlet}</p>
          {/if}

          <h3>{item.title}</h3>

          {#if item.description}
            <p class="description">{item.description}</p>
          {/if}
          <span class="placeholder">Add link</span>
        </article>
      {/if}
    {/each}
  </div>
</section>

<style lang="scss">
  @use '$lib/styles' as *;

  .work-samples {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: 0 auto var(--spacing-xxl);
  }

  h2 {
    font-size: var(--font-size-sm);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wider);
    font-family: var(--font-serif);
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--spacing-sm);
  }

  .sample-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: var(--spacing-sm);
  }

  .sample-grid--two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .sample-card {
    border: var(--border-width-thin) solid var(--color-border);
    padding: var(--spacing-lg) var(--spacing-md);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  .outlet {
    margin: 0;
    font-size: var(--font-size-xs);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wider);
    color: var(--color-medium-gray);
  }

  h3 {
    margin: 0;
    font-size: var(--font-size-xl);
  }

  .description {
    margin: 0;
    font-size: var(--font-size-sm);
    line-height: var(--leading-relaxed);
    flex: 1;
  }

  .placeholder {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--color-accent);
  }

  .sample-card--link {
    color: inherit;
    text-decoration: none;
    cursor: pointer;
    transition: var(--transition-opacity);
  }

  .sample-card--link:hover,
  .sample-card--link:focus-visible {
    color: #478bb8;
  }

  .sample-card--link:hover h3,
  .sample-card--link:focus-visible h3,
  .sample-card--link:hover .outlet,
  .sample-card--link:focus-visible .outlet {
    color: #478bb8;
  }

  .placeholder {
    color: var(--color-medium-gray);
  }

  @media (max-width: 1023px) {
    .sample-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
