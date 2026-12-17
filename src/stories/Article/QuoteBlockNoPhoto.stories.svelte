<!--
@component
QuoteBlockNoPhoto.stories.svelte — Storybook story for QuoteBlockNoPhoto
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import QuoteBlockNoPhoto from '$lib/components/Article/QuoteBlockNoPhoto.svelte';

  const { Story } = defineMeta({
    title: 'Article/QuoteBlockNoPhoto',
    component: QuoteBlockNoPhoto,
    render: template,
  });
</script>

{#snippet template(args)}
  <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
    <QuoteBlockNoPhoto {...args} />
  </div>
{/snippet}

<Story
  name="Default"
  args={{
    quote:
      'This is a pull quote without an accompanying photo. It visually matches the QuoteBlock series while omitting the image.',
    attribution: 'Jane Smith, Expert',
  }}
/>

<Story
  name="Short Quote"
  args={{
    quote: 'A shorter pull quote.',
    attribution: 'John Doe',
  }}
/>
