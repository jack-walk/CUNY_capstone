<!--
@component
NarrativeRail.svelte — Constrains long text to a mobile-like column.

Defaults to a right-biased desktop alignment to preserve white space,
similar to magazine-style layouts.
-->
<script>
  let {
    children,
    align = 'right', // 'right' | 'left' | 'center' | 'wide'
    compact = false,
  } = $props();
</script>

<section class="narrative-rail" data-align={align} data-compact={compact}>
  <div class="narrative-column">
    {@render children?.()}
  </div>
</section>

<style lang="scss">
  @use '$lib/styles' as *;

  .narrative-rail {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: 0 auto;
    padding-bottom: var(--spacing-xl);
  }

  .narrative-column {
    width: min(100%, var(--max-width-narrative));
  }

  .narrative-rail[data-compact='true'] {
    padding-bottom: 0;
  }

  .narrative-rail[data-align='right'] .narrative-column {
    width: 100%;
    margin-left: auto;
    margin-right: var(--narrative-desktop-offset);
  }

  .narrative-rail[data-align='right']:not([data-compact='true']) {
    display: grid;
    grid-template-columns: clamp(210px, 24vw, 300px) minmax(0, 1fr);
    gap: var(--spacing-lg);
  }

  .narrative-rail[data-align='right']:not([data-compact='true'])
    .narrative-column {
    grid-column: 2;
  }

  .narrative-rail[data-align='left'] .narrative-column {
    margin-right: auto;
    margin-left: var(--narrative-desktop-offset);
  }

  .narrative-rail[data-align='center'] .narrative-column {
    margin-left: auto;
    margin-right: auto;
  }

  .narrative-rail[data-align='wide'] .narrative-column {
    width: 100%;
  }

  @include mobile {
    .narrative-rail {
      width: min(100% - (var(--spacing-sm) * 2), var(--max-width-narrative));
      padding-bottom: var(--spacing-lg);
    }

    .narrative-rail[data-compact='true'] {
      padding-bottom: 0;
    }

    .narrative-rail[data-align='right']:not([data-compact='true']) {
      display: block;
    }

    .narrative-rail .narrative-column {
      width: min(100%, var(--max-width-narrative));
      margin-left: auto;
      margin-right: auto;
      grid-column: auto;
    }

    .narrative-rail[data-align='left'] .narrative-column,
    .narrative-rail[data-align='right'] .narrative-column {
      margin-left: auto;
      margin-right: auto;
    }
  }
</style>
