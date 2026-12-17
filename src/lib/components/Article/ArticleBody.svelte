<!--
@component
ArticleBody.svelte — NYCity News Service Style Article Content

A wrapper component that provides proper typography for article body text.
Uses sans-serif font for body, serif for subheadings.

USAGE EXAMPLE:
<ArticleBody>
  <p>Your article paragraphs go here...</p>
  <p>Each paragraph will be properly styled.</p>
</ArticleBody>
-->
<script>
  let {
    children, // The content passed between opening/closing tags
  } = $props();
</script>

<article class="article-body">
  {@render children()}
</article>

<style lang="scss">
  @use '../../styles' as *;

  /* Mobile-first: smaller text */
  .article-body {
    width: min(100% - (var(--spacing-md) * 2), 65ch);
    margin: 0 auto;
    font-family: var(--font-sans);
    font-size: 1.1rem;
    line-height: var(--leading-relaxed);
    color: var(--color-text);
  }

  .article-body::after {
    content: '';
    display: table;
    clear: both;
  }

  /* Paragraph styling */
  .article-body :global(p) {
    margin-bottom: var(--spacing-md);
    text-align: left;
  }

  .article-body :global(p:last-child) {
    margin-bottom: 0;
  }

  /* Links within article body */
  .article-body :global(a) {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
    text-decoration-color: currentColor;
  }

  .article-body :global(a:visited) {
    color: inherit;
  }

  .article-body :global(a:hover),
  .article-body :global(a:focus-visible) {
    color: var(--color-accent);
    text-decoration-color: var(--color-accent);
  }

  /* Subheadings within article */
  .article-body :global(h2) {
    font-family: var(--font-serif);
    font-size: var(--font-size-4xl);
    font-weight: var(--font-weight-normal);
    margin-top: var(--spacing-xl);
    margin-bottom: var(--spacing-sm);
    color: var(--color-dark);
  }

  .article-body :global(h3) {
    font-family: var(--font-serif);
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-normal);
    margin-top: var(--spacing-lg);
    margin-bottom: var(--spacing-sm);
    color: var(--color-dark);
  }

  /* Section headers: body text styling, bold, with extra spacing */
  .article-body :global(.section-header),
  .article-body :global(h3.section-header),
  .article-body :global(h4.section-header) {
    font-family: var(--font-sans);
    font-size: 1em;
    font-weight: var(--font-weight-bold);
    line-height: inherit;
    text-align: left;
    text-align-last: left;
    margin-top: var(--spacing-xl);
    margin-bottom: var(--spacing-md);
    color: var(--color-text);
  }

  .article-body :global(h3.section-header) {
    font-size: 1.15em;
  }

  /* Block quotes - NYCity style with blue left border */
  .article-body :global(blockquote) {
    border-left: var(--border-width-accent) solid var(--color-accent);
    margin: var(--spacing-lg) 0;
    padding: var(--spacing-sm) var(--spacing-sm);
    font-style: italic;
    font-size: var(--font-size-lg);
    line-height: var(--leading-normal);
    color: var(--color-dark);
  }

  .article-body :global(blockquote p) {
    margin-bottom: 0;
  }

  /* Lists */
  .article-body :global(ul),
  .article-body :global(ol) {
    margin-bottom: var(--spacing-md);
    padding-left: var(--spacing-md);
  }

  .article-body :global(li) {
    margin-bottom: var(--spacing-xs);
  }

  /* Strong/Bold text */
  .article-body :global(strong) {
    font-weight: var(--font-weight-semibold);
  }

  /* Tablet and up: larger text */
  @include tablet {
    .article-body {
      font-size: var(--font-size-lg);
      line-height: var(--leading-loose);
    }

    .article-body :global(blockquote) {
      font-size: var(--font-size-xl);
      padding-left: var(--spacing-md);
    }
  }
</style>
