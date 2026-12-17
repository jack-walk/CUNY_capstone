<!--
@component
InternshipHero.svelte — Full-width hero header for portfolio story pages.

Designed for internship/project landing pages with a strong headline,
supporting dek, and optional metadata labels.
-->
<script>
  import { asset } from '$app/paths';

  let {
    kicker = 'Internship Portfolio',
    title,
    dek = '',
    location = '',
    timeframe = '',
    backgroundImage = '',
  } = $props();

  const resolvedBackgroundImage = $derived(
    backgroundImage.startsWith('/') && !backgroundImage.startsWith('//')
      ? asset(backgroundImage)
      : backgroundImage
  );
</script>

<header
  class="internship-hero"
  style={resolvedBackgroundImage
    ? `--hero-background-image: linear-gradient(rgba(0, 0, 0, 0.38), rgba(0, 0, 0, 0.38)), url('${resolvedBackgroundImage}')`
    : ''}
>
  <div class="hero-inner">
    <p class="kicker">{kicker}</p>
    <h1>{title}</h1>

    {#if dek}
      <p class="dek">{dek}</p>
    {/if}

    {#if location || timeframe}
      <div class="meta">
        {#if location}
          <span>{location}</span>
        {/if}
        {#if timeframe}
          <span>{timeframe}</span>
        {/if}
      </div>
    {/if}
  </div>
</header>

<style lang="scss">
  @use '$lib/styles' as *;

  .internship-hero {
    width: 100%;
    min-height: clamp(220px, 32vh, 360px);
    display: flex;
    align-items: flex-end;
    background: linear-gradient(
      120deg,
      var(--color-cuny-blue-dark) 0%,
      var(--color-accent) 48%,
      var(--color-cuny-blue-light) 100%
    );
    background-image: var(--hero-background-image, none);
    background-size: cover;
    background-position: center;
    color: var(--color-white);
    margin-bottom: var(--spacing-md);
  }

  .hero-inner {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-hero));
    margin: 0 auto;
    padding: var(--spacing-lg) 0 var(--spacing-md);
  }

  .kicker {
    margin-bottom: var(--spacing-xs);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wider);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
    color: rgba(255, 255, 255, 0.92);
  }

  h1 {
    margin: 0;
    color: var(--color-white);
    font-size: clamp(2rem, 5.4vw, 4rem);
    max-width: 18ch;
    line-height: var(--leading-tight);
  }

  .dek {
    margin: var(--spacing-sm) 0 0;
    max-width: 58ch;
    font-size: var(--font-size-lg);
    line-height: var(--leading-relaxed);
    color: rgba(255, 255, 255, 0.93);
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-xs);
    margin-top: var(--spacing-md);
  }

  .meta span {
    padding: var(--spacing-xxs) var(--spacing-sm);
    border: var(--border-width-thin) solid rgba(255, 255, 255, 0.45);
    background: rgba(255, 255, 255, 0.14);
    font-size: var(--font-size-xs);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
  }

  @include mobile {
    .internship-hero {
      min-height: 220px;
    }

    .dek {
      font-size: var(--font-size-base);
    }
  }
</style>
