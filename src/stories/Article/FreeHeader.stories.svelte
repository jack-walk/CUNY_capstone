<!--
@component
FreeHeader.stories.svelte — Storybook story for FreeHeader
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import FreeHeader from '$lib/components/Article/FreeHeader.svelte';

  const { Story } = defineMeta({
    title: 'Article/FreeHeader',
    component: FreeHeader,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="max-width: 1000px; margin: 0 auto;">
    <FreeHeader {...args} />
  </div>
{/snippet}

<Story
  name="Default"
  args={{
    imageSrc: '/photos/dickie-1.jpeg',
    imageAlt: 'Sample header image',
    imageCaption:
      'Dickie Hearts waits in line at the IFC Center, a movie theater in the West Village.',
    subtitle: 'Article subtitle goes here',
    byline:
      'By <strong><a href="#">Jane Smith</a></strong> | December 15, 2026',
  }}
/>

<Story
  name="Without Caption"
  args={{
    imageSrc: '/photos/dickie-1.jpeg',
    imageAlt: 'Sample header image',
    subtitle: 'Article subtitle goes here',
    byline:
      'By <strong><a href="#">Jane Smith</a></strong> | December 15, 2026',
  }}
/>

<Story
  name="Minimal"
  args={{
    imageSrc: '/photos/dickie-1.jpeg',
    imageAlt: 'Sample header image',
    subtitle: 'Just a subtitle',
  }}
/>
