<!--
@component
PageBreak.svelte — Faint horizontal article section break

A thin, subtle horizontal rule that spans the same width as article body text.
Uses the accent color with reduced opacity.

USAGE EXAMPLE:
<PageBreak />
-->

<div class="page-break-wrap" aria-hidden="true">
  <hr class="page-break" />
</div>

<style lang="scss">
  @use '../../styles' as *;

  .page-break-wrap {
    width: min(100% - (var(--spacing-md) * 2), 65ch);
    margin: var(--spacing-xl) auto;
  }

  .page-break {
    border: 0;
    border-top: 1px solid var(--color-accent);
    opacity: 0.35;
    margin: 0;
  }
</style>
