<!--
@component
InlineImage.stories.svelte — Storybook story for InlineImage
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import InlineImage from '$lib/components/Article/InlineImage.svelte';

  const { Story } = defineMeta({
    title: 'Article/InlineImage',
    component: InlineImage,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
    <InlineImage {...args} />
  </div>
{/snippet}

<Story
  name="With Caption and Credit"
  args={{
    src: '/photos/brian-2.jpeg',
    alt: 'Sample image',
    caption: 'This is an image caption describing the photo.',
    credit: 'Photographer Name',
  }}
/>

<Story
  name="With Credit Only"
  args={{
    src: '/photos/dickie-1.jpeg',
    alt: 'Sample image',
    credit: 'Jack Walker/CUNY',
  }}
/>

<Story
  name="With Caption Only"
  args={{
    src: '/photos/dickie-2.jpeg',
    alt: 'Sample image',
    caption: 'This image has only a caption, no credit.',
  }}
/>
