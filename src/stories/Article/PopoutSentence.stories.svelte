<!--
@component
PopoutSentence.stories.svelte — Storybook story for PopoutSentence
-->
<script>
  import { Meta, Template, Story } from '@storybook/addon-svelte-csf';
  import PopoutSentence from '$lib/components/Article/PopoutSentence.svelte';
</script>

<Meta title="Article/PopoutSentence" component={PopoutSentence} />

<Template let:args>
  <div style="max-width: 1000px; margin: 0 auto; padding: 20px;">
    <PopoutSentence {...args} />
  </div>
</Template>

<Story
  name="Default"
  args={{
    quote:
      'This preserves the original highlighted quote style with a tinted background and accent border.',
    attribution: 'Jane Smith, Expert',
  }}
/>

<Story
  name="Short Quote"
  args={{
    quote: 'A shorter highlighted sentence.',
    attribution: 'John Doe',
  }}
/>
