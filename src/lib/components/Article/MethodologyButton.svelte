<!--
@component
MethodologyButton.svelte — Methodology action button

Styled button for toggling methodology information.
Uses Montserrat font for visual distinction.

USAGE EXAMPLE:
<MethodologyButton onClick={() => handleMethodology()} />
-->
<script>
  let { onClick = () => {} } = $props();
</script>

<button class="methodology-button" onclick={onClick}> Methodology </button>

<style lang="scss">
  @use '../../styles' as *;

  .methodology-button {
    font-family: var(--font-display);
    font-size: var(--font-size-md);
    font-weight: var(--font-weight-semibold);
    padding: var(--spacing-sm) var(--spacing-md);
    border: var(--border-width-thin) solid var(--color-accent);
    background-color: transparent;
    color: var(--color-accent);
    cursor: pointer;
    border-radius: var(--border-radius-sm);
    transition: all 0.2s ease;
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
  }

  .methodology-button:hover,
  .methodology-button:focus-visible {
    background-color: var(--color-accent);
    color: var(--color-white);
  }

  .methodology-button:active {
    transform: scale(0.98);
  }
</style>
