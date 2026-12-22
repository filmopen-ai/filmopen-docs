import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';

import { describe, expect, it } from 'vitest';

/** Read the rendered main navigation so route and nesting regressions are visible. */
function navigation(): string {
  const html = readFileSync('dist/docs/guides/account/index.html', 'utf8');
  const nav = /<nav\b[^>]*aria-label="Main"[\s\S]*?<\/nav>/.exec(html)?.[0];
  if (!nav) throw new Error('The built account page has no main navigation.');
  return nav;
}

/** Find a named group and keep its children, nested groups included, through its own closing details tag. */
function group(nav: string, label: string): string {
  const summary = [...nav.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/g)]
    .find((match) => match[0].replace(/<[^>]+>/g, '').trim() === label);
  if (!summary) throw new Error(`The main navigation has no ${label} group.`);
  const start = summary.index + summary[0].length;
  const tags = /<(\/?)details\b/g;
  tags.lastIndex = start;
  for (let depth = 0, tag = tags.exec(nav); tag; tag = tags.exec(nav)) {
    if (!tag[1]) depth++;
    else if (depth-- === 0) return nav.slice(start, tag.index);
  }
  throw new Error(`The ${label} group is not closed.`);
}

/** Name the groups directly or deeply inside a part of the navigation, in order. */
const summaries = (part: string): string[] =>
  [...part.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/g)].map((match) => match[0].replace(/<[^>]+>/g, '').trim());

/** The addresses a part of the navigation links, in order. */
const hrefs = (part: string): (string | undefined)[] => [...part.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);

/** A page Astro writes for a redirect: it holds nothing but the refresh to the new address. */
const redirect = (html: string): boolean => html.includes('<meta http-equiv="refresh"');

describe('guide navigation', () => {
  it('names the plugin types once and keeps their overview address', () => {
    const nav = navigation();
    expect((nav.match(/>Types of Plugins</g) ?? []).length).toBe(1);
    const types = group(nav, 'Types of Plugins');
    expect(types).toMatch(/href="\/docs\/guides\/plugin-types\/"[^>]*><span[^>]*>Overview<\/span>/);
    expect(summaries(types)).toEqual([]);
    expect(nav).not.toMatch(/<summary\b[^>]*>[\s\S]*?>plugin-types</);
    expect(nav).not.toMatch(/<summary\b[^>]*>[\s\S]*?>style-guides</);
  });

  it('keeps model and prompt types in their type group', () => {
    const types = group(navigation(), 'Types of Plugins');
    for (const slug of ['model-pickers', 'prompt-writers']) {
      expect(types).toContain(`href="/docs/guides/plugin-types/${slug}/"`);
    }
  });

  const categories = ['modern-cinema', 'classic-cinema', 'cell-phone', 'animated', 'experimental-cinema'];

  it('lists the Style Guides beside the plugin types: the visual styles, their overview first, then the directing styles', () => {
    const nav = navigation();
    expect((nav.match(/>Style Guides</g) ?? []).length).toBe(1);
    const order = ['Types of Plugins', 'Style Guides', 'List of plugins'].map((label) => nav.indexOf(`>${label}<`));
    expect(order.every((at, i) => at > (order[i - 1] ?? -1))).toBe(true);
    expect(summaries(group(nav, 'Guides'))).toEqual(['Types of Plugins', 'Style Guides', 'Visual Styles', 'List of plugins', 'Platforms']);
    const guides = group(nav, 'Style Guides');
    expect(summaries(guides)).toEqual(['Visual Styles']);
    const visual = categories.map((slug) => `/docs/guides/style-guides/visual-styles/${slug}/`);
    expect(hrefs(guides)).toEqual(['/docs/guides/style-guides/visual-styles/', ...visual, '/docs/guides/style-guides/directing-styles/']);
    expect(hrefs(group(guides, 'Visual Styles'))).toEqual(['/docs/guides/style-guides/visual-styles/', ...visual]);
    expect(guides).toMatch(/href="\/docs\/guides\/style-guides\/visual-styles\/"[^>]*><span[^>]*>All visual styles<\/span>/);
    expect(guides).toMatch(/href="\/docs\/guides\/style-guides\/directing-styles\/"[^>]*><span[^>]*>Directing Styles<\/span>/);
    expect(guides).not.toContain('>Overview<');
    const folder = 'src/content/docs/docs/guides/style-guides';
    expect(readdirSync(folder).sort()).toEqual(['directing-styles', 'visual-styles']);
    expect(readdirSync(join(folder, 'visual-styles')).sort()).toEqual(['index.md', ...categories.map((slug) => `${slug}.md`)].sort());
    expect(readdirSync(join(folder, 'directing-styles')).filter((name) => !name.endsWith('.jpg'))).toEqual(['index.md']);
  });

  it('shows each directing style with its picture, optimised by the build', () => {
    const page = readFileSync('dist/docs/guides/style-guides/directing-styles/index.html', 'utf8');
    for (const title of ['Epic World Adventure', 'Glossy Romantic Comedy', 'High-Octane Action', 'Quiet Cultural Indie', 'As Written']) {
      expect(page).toContain(`>${title}</h2>`);
    }
    const pictures = [...page.matchAll(/<img\b[^>]*src="([^"]+)"/g)].map((match) => match[1] ?? '');
    expect(pictures.filter((src) => src.startsWith('/_astro/'))).toHaveLength(5);
  });

  it('leaves a redirect at every address the Style Guides and fo-styles had', () => {
    const moved: [string, string][] = [
      ['docs/guides/fo-styles', '/docs/guides/fo-visual-styles/'],
      ['docs/guides/style-guides', '/docs/guides/style-guides/visual-styles/'],
      ...categories.map((slug): [string, string] => [`docs/guides/style-guides/${slug}`, `/docs/guides/style-guides/visual-styles/${slug}/`]),
    ];
    for (const [from, to] of moved) {
      const html = readFileSync(join('dist', from, 'index.html'), 'utf8');
      expect(redirect(html), from).toBe(true);
      expect(html, from).toContain(`url=${to}"`);
      expect(existsSync(join('dist', to, 'index.html')), to).toBe(true);
    }
  });

  it('lists the Platforms folder first, then every plugin guide as one direct page link', () => {
    const nav = navigation();
    const platforms = [...group(nav, 'Platforms').matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
    expect(platforms[0]).toBe('/docs/platforms/');
    for (const id of ['fal', 'openai', 'openrouter', 'xai', 'anthropic', 'google', 'elevenlabs', 'atlascloud', 'salad', 'comfyui', 'wan2gp']) {
      expect(platforms).toContain(`/docs/platforms/${id}/`);
    }
    expect(platforms.some((href) => href?.endsWith('-notes/'))).toBe(false);
    const expected = readdirSync('src/content/docs/docs/guides')
      .filter((name) => name.startsWith('fo-'))
      .sort()
      .map((name) => `/docs/guides/${name}/`);
    // Only the registered packages' own pages: another plug-in's guide may follow them (publishing.md).
    const list = nav.slice(nav.indexOf('List of plugins'), nav.indexOf('Specifications'));
    const links = [...list.matchAll(/<a\b[^>]*href="(\/docs\/guides\/fo-[^/]+\/)"/g)].map((match) => match[1]);
    expect(links).toEqual(expected);
    expect(list.indexOf('/docs/platforms/')).toBeGreaterThan(-1);
    expect(list.indexOf('/docs/platforms/')).toBeLessThan(list.indexOf('/docs/guides/fo-'));
  });

  it('links every built guide page exactly once, since the Guides group is listed by hand', () => {
    const nav = navigation();
    const root = 'dist/docs/guides';
    // A redirect left at a moved page's old address is not a page of its own (astro.config.mjs).
    const pages = readdirSync(root, { recursive: true, encoding: 'utf8' })
      .filter((file) => file === 'index.html' || file.endsWith(`${sep}index.html`))
      .filter((file) => !redirect(readFileSync(join(root, file), 'utf8')))
      .map((file) => `/docs/guides/${file.split(sep).slice(0, -1).map((part) => `${part}/`).join('')}`);
    expect(pages.length).toBeGreaterThan(20);
    for (const page of pages) {
      const links = nav.match(new RegExp(`href="${page.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g')) ?? [];
      expect(links.length, page).toBe(1);
    }
  });
});
