import type { MarkdownInstance } from 'astro';
import { withBase } from './site';

export interface Guide {
  order: number;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  standfirst: string;
  group: string;
  related: string[];
  downloads: { file: string; label: string }[];
  publishedOn?: string;
  updatedOn?: string;
}
const sources = import.meta.glob<MarkdownInstance<Guide>>('../guides/*.md', { eager: true });
export const articles = Object.values(sources).sort((a, b) => a.frontmatter.order - b.frontmatter.order);
export const guides = articles.map(article => article.frontmatter);
export const groups = [...new Set(guides.map(g => g.group))];
export const guideHref = (slug?: string) => withBase(slug ? '/guides/' + slug + '/' : '/guides/');
export const guideStoreUrl = 'https://apps.apple.com/app/apple-store/id6790999008?pt=128445076&ct=video_guides&mt=8';
const bySlug = new Map(guides.map(g => [g.slug, g]));
if (bySlug.size !== guides.length) throw new Error('Duplicate guide slug.');
export function findGuide(slug: string) {
  const item = bySlug.get(slug);
  if (!item) throw new Error('Missing related guide ' + slug);
  return item;
}
const optionalPages = import.meta.glob('../pages/{fix-srt-timing,export-srt-iphone}.astro');
export function publishedTool(path: 'fix-srt-timing' | 'export-srt-iphone') {
  return Object.hasOwn(optionalPages, '../pages/' + path + '.astro');
}
