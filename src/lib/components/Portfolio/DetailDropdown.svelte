<!--
@component
DetailDropdown.svelte — Reusable expandable disclosure for extra context.

Useful for methodology, reporting notes, or process details without
overwhelming the primary narrative flow.
-->
<script>
  let { heading, label = '', open = false, tight = false, children } = $props();
</script>

<details class="detail-dropdown" class:detail-dropdown--tight={tight} {open}>
  <summary>
    <span class="detail-summary-text">
      {#if label}
        <strong>{label}:</strong> {heading}
      {:else}
        {heading}
      {/if}
    </span>
  </summary>
  <div class="detail-body">
    {@render children?.()}
  </div>
</details>

<style lang="scss">
  .detail-dropdown {
    border: 0;
    padding: 0;
    margin: var(--spacing-lg) 0;
  }

  summary {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-sm);
    font-size: 1.1rem;
    font-weight: var(--font-weight-normal);
    font-family: var(--font-sans);
    list-style: none;
    color: var(--color-text);
    padding-bottom: var(--spacing-xs);
    border-bottom: 1px dotted
      color-mix(in srgb, var(--color-medium-gray) 70%, var(--color-white));
  }

  .detail-summary-text strong {
    font-weight: var(--font-weight-bold);
    color: var(--color-dark);
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: '▾';
    color: var(--color-medium-gray);
    font-weight: var(--font-weight-normal);
    line-height: 1;
    transform: rotate(0deg);
    transition: transform 0.2s ease;
  }

  details[open] summary::after {
    transform: rotate(180deg);
  }

  .detail-body {
    margin-top: var(--spacing-sm);
    padding: var(--spacing-sm) 0 var(--spacing-lg);
    color: var(--color-text);
    font-size: var(--font-size-base);
    line-height: var(--leading-relaxed);
  }

  .detail-dropdown--tight .detail-body {
    margin-top: 0;
    padding-top: 0;
  }

  .detail-body :global(p:last-child) {
    margin-bottom: 0;
  }
</style>
