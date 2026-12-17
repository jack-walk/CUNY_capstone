<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import StoryHeader from '$lib/components/Portfolio/StoryHeader.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/StoryHeader',
    component: StoryHeader,
    tags: ['autodocs'],
    args: {
      headline:
        'Marine Park residents have worried about aging trees for years. Are parks officials listening?',
      subheadline:
        'A data investigation reveals persistent service complaints and resident concerns over maintenance.',
      byline: 'By Jack Walker · September 2026',
      imageSrc: '/photos/parks-harlem-03.jpg',
      imageAlt: 'A neighborhood street with mature trees.',
      imageCredit: 'Irene Adeline Milanez',
    },
  });
</script>

<Story name="Default" />
