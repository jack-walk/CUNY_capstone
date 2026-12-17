<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import EmbedBand from '$lib/components/Portfolio/EmbedBand.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/EmbedBand',
    component: EmbedBand,
    tags: ['autodocs'],
    args: {
      title: 'Interactive Embed',
      source: '',
      caption: 'Caption text for this embedded item.',
      credit: 'Reporter or source credit',
      ratio: '16 / 9',
    },
  });
</script>

<Story name="Slot Content" asChild>
  <EmbedBand
    title="Graphic placeholder"
    caption="Fill with your own component."
  >
    <p>Drop a chart, map, or scrolly graphic component here.</p>
  </EmbedBand>
</Story>

<Story
  name="Iframe"
  args={{
    source: 'https://jack-walk.github.io/marine-park-trees/',
    title: 'Marine Park Trees',
    ratio: '16 / 10',
  }}
/>
