<!--
@component
MethodologyButton.stories.svelte — Storybook story for MethodologyButton
-->
<script>
  import { Meta, Template, Story } from '@storybook/addon-svelte-csf';
  import MethodologyButton from '$lib/components/Article/MethodologyButton.svelte';
</script>

<Meta title="Article/MethodologyButton" component={MethodologyButton} />

<Template let:args>
  <div style="padding: 20px;">
    <MethodologyButton {...args} />
  </div>
</Template>

<Story
  name="Default"
  args={{
    onClick: () => alert('Methodology clicked'),
  }}
/>
