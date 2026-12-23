import { base } from '$app/paths';

// Static previews are served as plain files, so links there need the extension.
const ext = import.meta.env.VITE_STATIC_PREVIEW ? '.html' : '';

export const work = (slug: string) => `${base}/work/${slug}${ext}`;
export const home = (hash = '') => `${base}/${ext ? 'index.html' : ''}${hash}`;
export const file = (path: string) =>
  ext && path.endsWith('.pdf') ? 'https://sakethbalijepalli.com' + path : base + path;
