<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import WorkSamplesGrid from '$lib/components/Portfolio/WorkSamplesGrid.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/WorkSamplesGrid',
    component: WorkSamplesGrid,
    tags: ['autodocs'],
    args: {
      sectionTitle: 'Additional work samples',
      items: [
        {
          outlet: 'Reuters Graphics',
          title: 'Supply-chain exposure tracker',
          description:
            'Interactive map connecting district-level data to tariff scenarios.',
          href: 'https://www.reuters.com',
        },
        {
          outlet: 'Reuters.com',
          title: 'Live election explainer module',
          description:
            'Reusable Q&A module for newsroom deployment during live updates.',
          href: '',
        },
      ],
    },
  });
</script>

<Story name="Default" />
