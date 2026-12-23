# sakethbalijepalli.com

A SvelteKit portfolio where each project has a small working model of its core idea.

```bash
npm install
npm run dev
npm test        # checks the logic behind the models
npm run check   # types
npm run build
```

## Where things are

| Change | File |
|---|---|
| Experience, open source, tools, links | `src/lib/data/site.ts` |
| Projects and their pages | `src/lib/data/projects.ts` |
| Models on the page | `src/lib/demos` |
| Rules the models follow | `src/lib/logic`, tested in `tests` |
| Colours and type | `src/app.css` |
| Résumé, photo, share images | `static` |

A new project needs an entry in `projects.ts`, a model registered in `src/lib/Demo.svelte` and a 1200 by 630 image at `static/og/<slug>.png`. Its page and sitemap entry follow from that.

## Contact form

Set `PUBLIC_WEB3FORMS_ACCESS_KEY` in Vercel, or in `.env` locally. Without it the page shows the email address and leaves the form out.
