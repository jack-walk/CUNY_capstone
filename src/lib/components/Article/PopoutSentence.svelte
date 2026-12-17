<!--
@component
PopoutSentence.svelte — Highlighted no-image callout sentence

Preserves the previous stylized no-image quote treatment with tinted background
and accent border for optional future use.

USAGE EXAMPLE:
<PopoutSentence
  quote="This is a highlighted sentence."
  attribution="Person Name"
/>
-->
<script>
  let { quote = '', attribution = '' } = $props();
</script>

<div class="popout-sentence">
  <div class="popout-sentence__content">
    <blockquote class="popout-sentence__quote">{quote}</blockquote>
    <p class="popout-sentence__attribution">{attribution}</p>
  </div>
</div>

<style lang="scss">
  @use '../../styles' as *;

  .popout-sentence {
    width: calc(100% - 48px);
    max-width: 80ch;
    margin: var(--spacing-xl) auto;
  }

  .popout-sentence__content {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-md);
    padding: var(--spacing-lg);
    background-color: #dbcccd;
    border-left: var(--border-width-accent) solid var(--color-accent);
  }

  .popout-sentence__quote {
    font-family: var(--font-display);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-semibold);
    line-height: var(--leading-tight);
    color: #2b1113;
    margin: 0;
    padding: 0;
    border: none;
    font-style: normal;
  }

  .popout-sentence__attribution {
    font-family: var(--font-display);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-normal);
    color: #5a3b3d;
    margin: 0;
  }

  @include mobile {
    .popout-sentence__quote {
      font-size: var(--font-size-xl);
    }

    .popout-sentence__content {
      padding: var(--spacing-md);
    }
  }
</style>
