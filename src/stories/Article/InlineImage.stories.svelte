<!--
@component
InlineImage.stories.svelte — Storybook story for InlineImage
-->
<script>
  import { Meta, Template, Story } from '@storybook/addon-svelte-csf';
  import InlineImage from '$lib/components/Article/InlineImage.svelte';
</script>

<Meta title="Article/InlineImage" component={InlineImage} />

<Template let:args>
  <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
    <InlineImage {...args} />
  </div>
</Template>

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
