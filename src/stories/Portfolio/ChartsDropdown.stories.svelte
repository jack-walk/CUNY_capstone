<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import ChartsDropdown from '$lib/components/Portfolio/ChartsDropdown.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/ChartsDropdown',
    component: ChartsDropdown,
    tags: ['autodocs'],
    args: {
      heading: 'Reuters charts: labor and inflation',
      helperText: 'Tap to expand charts',
      open: true,
      charts: [
        { title: 'Chart one', src: 'https://www.datawrapper.de/_/jywnK/' },
        { title: 'Chart two', src: 'https://www.datawrapper.de/_/qMpnf/' },
      ],
    },
  });
</script>

<Story name="Two Charts" />

<Story
  name="Three Charts"
  args={{
    heading: 'Reuters charts: policy impact',
    open: true,
    charts: [
      { title: 'Chart one', src: 'https://www.datawrapper.de/_/3IH5v/' },
      { title: 'Chart two', src: 'https://www.datawrapper.de/_/5fmE8/' },
      { title: 'Chart three', src: 'https://www.datawrapper.de/_/xyKUY/' },
    ],
  }}
/>
