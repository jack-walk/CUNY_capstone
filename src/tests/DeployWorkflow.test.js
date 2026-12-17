import { readFileSync } from 'node:fs';
import { load } from 'js-yaml';
import { describe, expect, it } from 'vitest';

const workflow = load(readFileSync('.github/workflows/deploy.yml', 'utf8'));
const steps = workflow.jobs.package.steps;

describe('Pages artifact packaging', () => {
  it('requires the site artifact and optionally downloads Storybook into the site', () => {
    const site = steps.find((step) => step.name === 'Download site artifact');
    const storybook = steps.find(
      (step) => step.name === 'Download storybook artifact'
    );
    const pages = steps.find((step) => step.name === 'Upload Pages artifact');

    expect(site.with).toEqual({ name: 'site-build', path: 'build' });
    expect(storybook.uses).toBe('actions/download-artifact@v5');
    expect(storybook.with).toEqual({
      pattern: 'storybook-build',
      path: 'build/storybook',
    });
    expect(pages.with.path).toBe('build');
    expect(steps.indexOf(site)).toBeLessThan(steps.indexOf(storybook));
    expect(steps.indexOf(storybook)).toBeLessThan(steps.indexOf(pages));
  });
});
