import { error } from '@sveltejs/kit';
import { projects } from '$lib/data/projects';

export const entries = () => projects.map((p) => ({ slug: p.slug }));

export function load({ params }) {
  const slug = params.slug.replace(/\.html$/, ''); // static previews keep the extension
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) error(404, 'No project here');
  return { project: projects[i], next: projects[(i + 1) % projects.length] };
}
