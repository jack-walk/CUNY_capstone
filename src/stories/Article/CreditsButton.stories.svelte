<!--
@component
CreditsButton.stories.svelte — Storybook story for CreditsButton
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import CreditsButton from '$lib/components/Article/CreditsButton.svelte';

  const { Story } = defineMeta({
    title: 'Article/CreditsButton',
    component: CreditsButton,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="padding: 20px;">
    <CreditsButton {...args} />
  </div>
{/snippet}

<Story
  name="Default"
  args={{
    onClick: () => alert('Credits clicked'),
  }}
/>
