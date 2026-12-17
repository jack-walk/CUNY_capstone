<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import AudioPlayer from '$lib/components/Media/AudioPlayer.svelte';

  const { Story } = defineMeta({
    title: 'Media/AudioPlayer',
    component: AudioPlayer,
    tags: ['autodocs'],
    args: {
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
      title: 'Birding in Prospect Park',
      imageSrc: '/photos/bunnies.png',
      imageAlt: 'A white rabbit outdoors.',
      imageCredit: 'Jack Walker',
      caption: 'Listen to a short audio segment with accompanying artwork.',
    },
  });
</script>

<Story name="Default" />

<Story
  name="Without Artwork"
  args={{
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
    title: 'Audio story preview',
    caption: 'The title and player span the card when no image is supplied.',
  }}
/>

<Story
  name="Downloadable"
  args={{
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3',
    title: 'Downloadable recording',
    caption: 'This version also includes a download link.',
    download: true,
  }}
/>
