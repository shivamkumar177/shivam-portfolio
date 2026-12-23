# Shivam Kumar’s portfolio

A static site built with [Astro](https://astro.build), TypeScript and plain CSS.

## Run it

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev        # work on the site at http://127.0.0.1:4321, drafts included
npm run build      # check types and build the finished site into dist/
npm run preview    # view that finished build
```

Every file the site needs ends up in `dist/`, so any static host works.

## Edit the content

| What | Where |
| --- | --- |
| Tagline, bio, experience, projects | `src/data/home.ts` |
| Email, GitHub, LinkedIn, site address, page title and description | `src/data/site.ts` |
| Blog posts | `src/content/writing/` |
| Colours of the panorama | `src/lib/palette.ts` |

A link left as `''` isn’t shown. Fill it in and it appears:

- **GitHub and LinkedIn**: `github` and `linkedin` in `src/data/site.ts`
- **8Bends and 36parts**: `url` on each project in `src/data/home.ts`
- **Truckx and Crediwatch in the bio**: `bioLinks` in `src/data/home.ts`

Setting `email` to `''` removes the address from every page.

Once you have a domain, set `url` in `src/data/site.ts`. That turns on canonical links and the preview image (`public/og.png`) that shows when someone shares the site.

## Add a post

1. Copy `src/content/writing/example-draft.md` to a new file, such as `my-first-post.md`. The file name becomes the address: `/writing/my-first-post/`.
2. Change the title, description, date and text.
3. Delete the `draft: true` line to publish it.

Drafts show up in `npm run dev` only. The Writing section stays hidden on the finished site until at least one post is published.
