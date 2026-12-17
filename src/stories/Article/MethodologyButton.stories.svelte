<!--
@component
MethodologyButton.stories.svelte — Storybook story for MethodologyButton
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import MethodologyButton from '$lib/components/Article/MethodologyButton.svelte';

  const { Story } = defineMeta({
    title: 'Article/MethodologyButton',
    component: MethodologyButton,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="padding: 20px;">
    <MethodologyButton {...args} />
  </div>
{/snippet}

<Story
  name="Default"
  args={{
    onClick: () => alert('Methodology clicked'),
  }}
/>
