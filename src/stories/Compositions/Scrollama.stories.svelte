<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import Scrollama from '$lib/components/Compositions/Scrollama.svelte';

  const { Story } = defineMeta({
    title: 'Compositions/Scrollama',
    component: Scrollama,
    tags: ['autodocs'],
    parameters: { layout: 'fullscreen' },
    args: {
      images: [
        { src: '/photos/scrollama/stage1.png', alt: 'A closed movie screen' },
        ...Array.from({ length: 6 }, () => ({
          src: '/photos/scrollama/stage11.png',
          alt: 'A movie screen',
        })),
      ],
      stepOneVideo: '/photos/scrollama/screen-animation_draft.mp4',
      videoStepIndex: 1,
    },
  });
</script>

<Story name="Default" />
