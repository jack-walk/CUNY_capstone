<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import DetailDropdown from '$lib/components/Portfolio/DetailDropdown.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/DetailDropdown',
    component: DetailDropdown,
    tags: ['autodocs'],
    args: {
      heading: 'Reporting notes',
      open: false,
    },
  });
</script>

<Story name="Default" asChild>
  <div style="max-width: 42rem; margin: 2rem auto; padding: 0 1rem;">
    <DetailDropdown heading="Reporting notes">
      <p>
        Use this component for methods, definitions, or added context that
        supports the story but should stay collapsible.
      </p>
    </DetailDropdown>
  </div>
</Story>

<Story name="Open" asChild>
  <div style="max-width: 42rem; margin: 2rem auto; padding: 0 1rem;">
    <DetailDropdown heading="How this analysis was done" open={true}>
      <p>
        Data was cleaned in Python, verified against source docs, and reviewed
        with editors before publication.
      </p>
    </DetailDropdown>
  </div>
</Story>
