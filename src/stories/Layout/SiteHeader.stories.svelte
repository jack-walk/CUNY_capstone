<!--
  SiteHeader.stories.svelte

  Stories for the SiteHeader component.
  SiteHeader displays the portfolio top banner with bunny toggle, centered
  brand button, and right-side social links.

  Props:
  - centerLabel: Center button text shown in masthead
  - centerHref: Center button URL
  - emailLabel: Right-side email label
  - emailHref: Right-side email URL
  - linkedinLabel: Right-side LinkedIn label
  - linkedinHref: Right-side LinkedIn URL
  - githubLabel: Right-side GitHub label
  - githubHref: Right-side GitHub URL
  - blueskyLabel: Right-side Bluesky label
  - blueskyHref: Right-side Bluesky URL
-->
<script module>
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import SiteHeader from '$lib/components/Layout/SiteHeader.svelte';

  const { Story } = defineMeta({
    title: 'Layout/SiteHeader',
    component: SiteHeader,
    tags: ['autodocs'],
    parameters: {
      // Use fullscreen layout so the header spans the full story width
      layout: 'fullscreen',
    },
    argTypes: {
      centerLabel: {
        control: 'text',
        description: 'Center masthead button label',
      },
      centerHref: {
        control: 'text',
        description: 'Center masthead button URL',
      },
      emailLabel: {
        control: 'text',
        description: 'Right-side email link label',
      },
      emailHref: {
        control: 'text',
        description: 'Right-side email link URL',
      },
      linkedinLabel: {
        control: 'text',
        description: 'Right-side LinkedIn link label',
      },
      linkedinHref: {
        control: 'text',
        description: 'Right-side LinkedIn link URL',
      },
      githubLabel: {
        control: 'text',
        description: 'Right-side GitHub link label',
      },
      githubHref: {
        control: 'text',
        description: 'Right-side GitHub link URL',
      },
      blueskyLabel: {
        control: 'text',
        description: 'Right-side Bluesky link label',
      },
      blueskyHref: {
        control: 'text',
        description: 'Right-side Bluesky link URL',
      },
    },
  });
</script>

<!-- Default: portfolio top banner -->
<Story name="Default" />

<!-- Custom center button -->
<Story
  name="Custom Center Button"
  args={{
    centerLabel: '[MY-WORK]',
    centerHref: 'https://jackwalker.xyz',
  }}
/>

<!-- Custom social links -->
<Story
  name="Custom Social Links"
  args={{
    emailLabel: 'Email Me',
    linkedinLabel: 'LinkedIn Profile',
    githubLabel: 'GitHub Repo',
    blueskyLabel: 'Bluesky Feed',
  }}
/>
