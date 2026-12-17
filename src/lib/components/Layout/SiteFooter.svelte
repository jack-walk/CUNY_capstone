<!--
@component
SiteFooter.svelte — Author footer (Climate Cafe inspired)

Compact author card footer with profile image, short bio, and contact links.
Designed to keep existing project color/typography tokens.
-->
<script>
  import { asset } from '$app/paths';

  let {
    label = 'About the Author',
    authorName = 'Jack Walker',
    bio = "Jack Walker is a data journalist based in Brooklyn who has contributed to outlets like Reuters, WNYC, The Advocate, Them, West Virginia Public Broadcasting and Pittsburgh's Public Source. He is originally from Maryland.",
    email = 'jack.walker73@journalism.cuny.edu',
    websiteHref = 'https://jackwalker.xyz',
    websiteLabel = 'jackwalker.xyz',
    photoSrc = '/photos/jack-1.jpeg',
    photoAlt = 'Jack Walker',
  } = $props();

  const resolvedPhoto = $derived(
    photoSrc.startsWith('/') && !photoSrc.startsWith('//')
      ? asset(photoSrc)
      : photoSrc
  );
</script>

<footer class="site-footer" aria-label="Author information">
  <div class="site-footer__inner">
    <img
      src={resolvedPhoto}
      alt={photoAlt || authorName}
      class="site-footer__photo"
    />

    <div class="site-footer__text">
      <div class="site-footer__label-row">
        <span class="site-footer__label">{label}</span>
        <span class="site-footer__copyright">&copy; Walker 2026</span>
      </div>
      <p class="site-footer__bio">{bio}</p>
      <p class="site-footer__links">
        <span class="site-footer__link-item">
          <strong>Email:</strong>
          <a href={`mailto:${email}`}>{email}</a>
        </span>
        <span class="divider" aria-hidden="true">|</span>
        <span class="site-footer__link-item">
          <strong>Website:</strong>
          <a href={websiteHref}>{websiteLabel}</a>
        </span>
      </p>
    </div>
  </div>
</footer>

<style lang="scss">
  @use '$lib/styles' as *;

  .site-footer {
    width: 100%;
    margin-top: 50px;
    padding: calc(var(--spacing-lg) + var(--spacing-xs)) 24px
      calc(var(--spacing-xxl) + var(--spacing-sm));
    background: var(--color-cuny-blue-dark);
    box-sizing: border-box;
  }

  .site-footer__inner {
    width: 100%;
    max-width: 600px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 22px;
  }

  .site-footer__photo {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    object-fit: cover;
    object-position: top;
    flex-shrink: 0;
    border: 3px solid var(--color-border);
    opacity: 0.95;
  }

  .site-footer__text {
    color: var(--color-white);
    font-family: Verdana, sans-serif;
    min-width: 0;
    opacity: 0.85;
  }

  .site-footer__label {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 10px;
    font-weight: var(--font-weight-bold);
    color: color-mix(in srgb, var(--color-white) 84%, var(--color-accent));
  }

  .site-footer__label-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--spacing-sm);
    margin-bottom: 6px;
  }

  .site-footer__bio {
    margin: 0;
    font-size: 13px;
    line-height: 1.6;
    color: inherit;
    max-width: none;
  }

  .site-footer__links {
    margin: 12px 0 0;
    font-size: 12px;
    line-height: 1.5;
    color: inherit;
  }

  .site-footer__link-item {
    display: inline;
  }

  .site-footer__links a {
    color: var(--color-white);
    text-decoration: none;
  }

  .site-footer__links a:hover,
  .site-footer__links a:focus-visible {
    text-decoration: underline;
    text-decoration-color: #478bb8;
    text-underline-offset: 2px;
  }

  .site-footer__copyright {
    color: var(--color-white);
    font-family: Verdana, sans-serif;
    font-size: 0.625rem;
    line-height: var(--leading-caption);
    opacity: 0.55;
    white-space: nowrap;
  }

  .divider {
    margin: 0 6px;
    color: color-mix(in srgb, var(--color-white) 55%, var(--color-medium-gray));
  }

  @include mobile {
    .site-footer {
      padding: var(--spacing-lg) 16px
        calc(var(--spacing-xxl) + var(--spacing-sm));
    }

    .site-footer__inner {
      max-width: 600px;
      flex-direction: row;
      align-items: center;
      gap: 16px;
      text-align: left;
    }

    .site-footer__photo {
      width: 72px;
      height: 72px;
    }

    .site-footer__links {
      font-size: 12px;
    }

    .site-footer__link-item {
      display: block;
    }

    .divider {
      display: none;
    }

    .site-footer__label-row {
      justify-content: space-between;
    }
  }
</style>
