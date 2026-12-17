<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import InternshipHero from '$lib/components/Portfolio/InternshipHero.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/InternshipHero',
    component: InternshipHero,
    tags: ['autodocs'],
    args: {
      kicker: 'Summer 2026',
      title: 'Reuters internship portfolio',
      dek: 'A reusable hero for internship case studies and project pages.',
      location: 'New York',
      timeframe: 'June–August 2026',
      backgroundImage: '',
    },
  });
</script>

<Story name="Default" />

<Story
  name="With Background Image"
  args={{
    backgroundImage: '/photos/parks-harlem-01.jpg',
  }}
/>
