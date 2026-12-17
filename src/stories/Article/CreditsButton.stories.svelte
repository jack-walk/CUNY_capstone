<!--
@component
CreditsButton.stories.svelte — Storybook story for CreditsButton
-->
<script>
  import { Meta, Template, Story } from '@storybook/addon-svelte-csf';
  import CreditsButton from '$lib/components/Article/CreditsButton.svelte';
</script>

<Meta title="Article/CreditsButton" component={CreditsButton} />

<Template let:args>
  <div style="padding: 20px;">
    <CreditsButton {...args} />
  </div>
</Template>

<Story
  name="Default"
  args={{
    onClick: () => alert('Credits clicked'),
  }}
/>
