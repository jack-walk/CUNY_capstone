<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import NarrativeRail from '$lib/components/Portfolio/NarrativeRail.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/NarrativeRail',
    component: NarrativeRail,
    tags: ['autodocs'],
    args: {
      align: 'right',
    },
  });
</script>

<Story name="Right Aligned" asChild>
  <NarrativeRail align="right">
    <p>
      This text stays constrained to a mobile-like width and shifts right on
      desktop to preserve asymmetric white space.
    </p>
  </NarrativeRail>
</Story>

<Story name="Centered" asChild>
  <NarrativeRail align="center">
    <p>
      Use center alignment when you want the same narrow reading width without
      directional bias.
    </p>
  </NarrativeRail>
</Story>
