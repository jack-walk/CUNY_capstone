<!--
@component
ChartsDropdown.svelte — Collapsible chart bundle for grouped embeds.

Use this to place 2–3 related charts inside one expandable section with
clean, stacked embeds.
-->
<script>
  import { onMount } from 'svelte';

  let {
    heading = 'Chart group',
    charts = [], // [{ title, src, height }]
    open = false,
    singleColumn = false,
  } = $props();

  // svelte-ignore state_referenced_locally
  // The prop sets only the initial disclosure state; subsequent toggles are local.
  let isOpen = $state(open);

  function resolveChartSrc(src) {
    if (!src) return '';

    if (src.includes('datawrapper.dwcdn.net')) {
      return src;
    }

    const match = src.match(/datawrapper\.de\/_\/([A-Za-z0-9]+)/);
    if (!match) return src;

    const chartId = match[1];
    const versionMatch = src.match(/[?&]v=(\d+)/);
    const version = versionMatch ? versionMatch[1] : '1';
    return `https://datawrapper.dwcdn.net/${chartId}/${version}/`;
  }

  function chartIdFromSrc(src) {
    const resolved = resolveChartSrc(src);
    const match = resolved.match(/datawrapper\.dwcdn\.net\/([A-Za-z0-9]+)\//);
    return match ? match[1] : null;
  }

  onMount(() => {
    function handleMessage(event) {
      const data = event?.data;
      if (!data || !data['datawrapper-height']) return;

      const heights = data['datawrapper-height'];
      for (const id in heights) {
        const iframe = document.getElementById(`datawrapper-chart-${id}`);
        if (iframe) {
          iframe.style.setProperty('--chart-height', `${heights[id]}px`);
        }
      }
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  });
</script>

<section class="charts-dropdown-wrap" aria-label={heading}>
  <details class="charts-dropdown" bind:open={isOpen}>
    <summary>{heading}</summary>

    {#if isOpen}
      <div class="charts-dropdown__body">
        <div
          class:charts-grid--single={singleColumn}
          class:charts-grid--odd={charts.length > 1 && charts.length % 2 === 1}
          class="charts-grid"
          data-count={charts.length}
        >
          {#each charts as chart, i (chart.src ?? i)}
            <figure class="chart-item">
              <iframe
                id={`datawrapper-chart-${chartIdFromSrc(chart.src) ?? `chart-${i}`}`}
                src={resolveChartSrc(chart.src)}
                title={chart.title || `Chart ${i + 1}`}
                loading="lazy"
                scrolling="no"
                style={`--chart-height: ${chart.height ? `${chart.height}px` : '420px'};`}
              ></iframe>
            </figure>
          {/each}
        </div>
      </div>
    {/if}
  </details>
</section>

<style lang="scss">
  @use '$lib/styles' as *;

  .charts-dropdown-wrap {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-hero));
    margin: var(--spacing-lg) auto;
  }

  .charts-dropdown {
    border: 0;
    padding: 0;
  }

  summary {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-sm);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    font-family: var(--font-serif);
    letter-spacing: 0.01em;
    list-style: none;
    color: var(--color-dark);
    padding-bottom: var(--spacing-xs);
    border-bottom: 1px dotted
      color-mix(in srgb, var(--color-medium-gray) 70%, var(--color-white));
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary::after {
    content: '▾';
    color: var(--color-medium-gray);
    font-weight: var(--font-weight-bold);
    line-height: 1;
    transform: rotate(0deg);
    transition: transform 0.2s ease;
  }

  details[open] summary::after {
    transform: rotate(180deg);
  }

  .charts-dropdown__body {
    margin-top: var(--spacing-sm);
    padding: var(--spacing-sm) 0;
  }

  .charts-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-sm);
  }

  .charts-grid--single {
    grid-template-columns: 1fr;
  }

  .chart-item {
    margin: 0;
    border: 0;
    background: transparent;
    padding: var(--spacing-sm) 0;
  }

  .chart-item:nth-child(n + 3) {
    border-top: 1px dotted
      color-mix(in srgb, var(--color-medium-gray) 60%, var(--color-white));
  }

  .charts-grid--single .chart-item:nth-child(n + 3) {
    border-top: 0;
  }

  .charts-grid--single .chart-item + .chart-item {
    border-top: 1px dotted
      color-mix(in srgb, var(--color-medium-gray) 60%, var(--color-white));
  }

  .charts-grid--odd .chart-item:last-child {
    grid-column: 1 / -1;
    width: 100%;
    justify-self: stretch;
  }

  .charts-grid--single.charts-grid--odd .chart-item:last-child {
    grid-column: auto;
    width: 100%;
    justify-self: stretch;
  }

  iframe {
    width: 100%;
    min-height: 180px;
    height: var(--chart-height);
    border: 0;
    display: block;
  }

  @include mobile {
    .charts-dropdown-wrap {
      width: min(100% - (var(--spacing-sm) * 2), var(--max-width-hero));
      margin-left: auto;
      margin-right: auto;
    }

    iframe {
      min-height: 180px;
      height: var(--chart-height);
    }

    .charts-grid {
      grid-template-columns: 1fr;
    }

    .chart-item:nth-child(n + 3) {
      border-top: 0;
    }

    .chart-item + .chart-item {
      border-top: 1px dotted
        color-mix(in srgb, var(--color-medium-gray) 60%, var(--color-white));
    }

    .charts-grid--odd .chart-item:last-child {
      grid-column: auto;
      width: 100%;
    }
  }
</style>
