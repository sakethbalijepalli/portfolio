import { site } from '$lib/data/site';
import { projects } from '$lib/data/projects';

export const prerender = true;

export function GET() {
  const paths = ['/', ...projects.map((p) => `/work/${p.slug}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
