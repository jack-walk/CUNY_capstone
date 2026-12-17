<!--
@component
SiteHeader.svelte — Portfolio top banner used across the site.
-->
<script>
  import ProfileContactLink from '$lib/components/Portfolio/ProfileContactLink.svelte';
  import IconEmail from '$lib/components/Icons/IconEmail.svelte';
  import IconGitHub from '$lib/components/Icons/IconGitHub.svelte';
  import IconLinkedIn from '$lib/components/Icons/IconLinkedIn.svelte';
  import IconBluesky from '$lib/components/Icons/IconBluesky.svelte';

  let {
    centerLabel = '[JACK-WALKER]',
    centerHref = 'https://jackwalker.xyz',
    emailLabel = 'Email',
    emailHref = 'mailto:jackwalkerwv@gmail.com',
    linkedinLabel = 'LinkedIn',
    linkedinHref = 'https://www.linkedin.com/in/jacktmwalker/',
    githubLabel = 'Github',
    githubHref = 'https://github.com/jack-walk',
    blueskyLabel = 'Bluesky',
    blueskyHref = 'https://bsky.app/profile/jackwalker.bsky.social',
  } = $props();

  const topContacts = $derived([
    {
      label: emailLabel,
      href: emailHref,
      icon: IconEmail,
      external: false,
    },
    {
      label: githubLabel,
      href: githubHref,
      icon: IconGitHub,
      external: true,
    },
    {
      label: linkedinLabel,
      href: linkedinHref,
      icon: IconLinkedIn,
      external: true,
    },
    {
      label: blueskyLabel,
      href: blueskyHref,
      icon: IconBluesky,
      external: true,
    },
  ]);
</script>

<header class="site-header">
  <div class="contact-banner">
    <div class="banner-inner">
      <div class="top-nav__left">
        <a
          href={centerHref}
          class="top-nav__brand-link"
          aria-label={centerLabel}
        >
          <span class="top-nav__brand-text">{centerLabel}</span>
        </a>
      </div>

      <ul class="top-contact-links" aria-label="Contact links">
        {#each topContacts as contact (contact.label)}
          <ProfileContactLink
            href={contact.href}
            label={contact.label}
            external={contact.external}
            icon={contact.icon}
            variant="banner"
          />
        {/each}
      </ul>
    </div>
  </div>
</header>

<style lang="scss">
  @use '../../styles' as *;

  .site-header {
    margin-bottom: 0;
  }

  .contact-banner {
    background: var(--color-cuny-blue-dark);
    border-bottom: var(--border-width-thin) solid
      color-mix(in srgb, var(--color-cuny-blue-dark) 72%, var(--color-white));
  }

  .banner-inner {
    width: min(100% - (var(--spacing-md) * 2), var(--max-width-narrative));
    margin: 0 auto;
    padding: calc(var(--spacing-xxs) + 2px) 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    column-gap: var(--spacing-sm);
    min-height: 34px;
    font-family: var(--font-serif);
  }

  .top-nav__left {
    justify-self: start;
  }

  .top-nav__brand-link {
    color: var(--color-white);
    text-decoration: none;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    line-height: 1;
  }

  .top-nav__brand-link:hover,
  .top-nav__brand-link:focus-visible {
    text-decoration: underline;
    text-decoration-color: #478bb8;
    text-underline-offset: 2px;
  }

  .top-nav__brand-text {
    font-size: 15px;
    font-weight: 700;
    color: var(--color-white);
    white-space: nowrap;
    cursor: pointer;
    font-family: var(--font-serif);
    display: inline-block;
    line-height: 1;
  }

  .top-contact-links {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-wrap: nowrap;
    gap: var(--spacing-sm);
    justify-content: flex-end;
    justify-self: end;
    align-items: center;
    line-height: 1;
    max-width: 100%;
    color: var(--color-white);
  }

  @media (max-width: 1023px) {
    .banner-inner {
      width: min(100% - (var(--spacing-sm) * 2), var(--max-width-narrative));
      padding: var(--spacing-xs) 0;
      min-height: 40px;
      grid-template-columns: 1fr auto;
      column-gap: var(--spacing-xs);
    }

    .top-nav__left {
      justify-self: start;
    }

    .top-nav__brand-text {
      font-size: 14px;
    }

    .top-contact-links {
      gap: var(--spacing-xs);
      justify-self: end;
    }

    .top-contact-links :global(.contact-item.banner a span) {
      display: none;
    }

    .top-contact-links :global(.contact-item.banner a) {
      padding: 0;
      gap: 0;
    }

    .top-contact-links :global(.contact-item.banner svg) {
      width: 18px;
      height: 18px;
    }

    .site-header {
      margin-bottom: var(--spacing-sm);
    }
  }
</style>
