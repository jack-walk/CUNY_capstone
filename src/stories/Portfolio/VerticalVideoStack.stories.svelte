<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import VerticalVideoStack from '$lib/components/Portfolio/VerticalVideoStack.svelte';

  const { Story } = defineMeta({
    title: 'Portfolio/VerticalVideoStack',
    component: VerticalVideoStack,
    tags: ['autodocs'],
    parameters: {
      layout: 'fullscreen',
    },
  });
</script>

<Story name="Default" asChild>
  <VerticalVideoStack
    videos={[
      {
        title: 'Trending clip',
        src: '/videos/trending.mp4',
        credit: 'Jack Walker',
      },
      { title: 'Second vertical clip', src: '/videos/trending-2.mp4' },
    ]}
  >
    <p>
      This section keeps text on the right while portrait videos sit in the left
      whitespace.
    </p>
    <p>
      It is useful for phone-shaped clips, reels, and social story captures.
    </p>
  </VerticalVideoStack>
</Story>
