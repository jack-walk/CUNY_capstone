<!--
@component
CreditsButton.svelte — Credits action button

Styled button for displaying credits information.
Uses Montserrat font for visual distinction.

USAGE EXAMPLE:
<CreditsButton onClick={() => handleCredits()} />
-->
<script>
  let { onClick = () => {} } = $props();
</script>

<button class="credits-button" onclick={onClick}> Credits </button>

<style lang="scss">
  @use '../../styles' as *;

  .credits-button {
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

  .credits-button:hover,
  .credits-button:focus-visible {
    background-color: var(--color-accent);
    color: var(--color-white);
  }

  .credits-button:active {
    transform: scale(0.98);
  }
</style>
