<!--
@component
PageBreak.stories.svelte — Storybook story for PageBreak
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import PageBreak from '$lib/components/Article/PageBreak.svelte';

  const { Story } = defineMeta({
    title: 'Article/PageBreak',
    component: PageBreak,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
    <p style="margin-bottom: 12px;">Content above break</p>
    <PageBreak {...args} />
    <p style="margin-top: 12px;">Content below break</p>
  </div>
{/snippet}

<Story name="Default" />
