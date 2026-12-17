<!--
@component
QuoteBlock.stories.svelte — Storybook story for QuoteBlock
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import QuoteBlock from '$lib/components/Article/QuoteBlock.svelte';

  const { Story } = defineMeta({
    title: 'Article/QuoteBlock',
    component: QuoteBlock,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
    <QuoteBlock {...args} />
  </div>
{/snippet}

<Story
  name="With Image Left"
  args={{
    quote:
      'This is a compelling pull quote that spans the full width with an image on the left side.',
    attribution: 'Jane Smith, Expert',
    imageSrc: '/photos/dickie-2.jpeg',
    imageAlt: 'Quote reference image',
    imageAlign: 'left',
  }}
/>

<Story
  name="With Image Right"
  args={{
    quote: 'This quote has the image positioned on the right side of the text.',
    attribution: 'John Doe, Source',
    imageSrc: '/photos/dickie-1.jpeg',
    imageAlt: 'Quote reference image',
    imageAlign: 'right',
  }}
/>

<Story
  name="Without Image"
  args={{
    quote: 'This quote block has no image, just text.',
    attribution: 'Another Person',
  }}
/>
