# tkwsa.dev

[![CI](https://github.com/tkwsa/tkwsa.dev/actions/workflows/ci.yml/badge.svg)](https://github.com/tkwsa/tkwsa.dev/actions/workflows/ci.yml)
[![tkwsa.dev](https://img.shields.io/website?url=https%3A%2F%2Ftkwsa.dev&label=tkwsa.dev)](https://tkwsa.dev)
[![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?logo=cloudflarepages&logoColor=white)](https://pages.cloudflare.com/)
[![Zenn](https://img.shields.io/badge/Zenn-tkwsa-3EA8FF?logo=zenn&logoColor=white)](https://zenn.dev/tkwsa)
[![DEV](https://img.shields.io/badge/DEV-tkwsa-0A0A0A?logo=devdotto&logoColor=white)](https://dev.to/tkwsa)

Source of [tkwsa.dev](https://tkwsa.dev), a personal site built with Astro and hosted on Cloudflare Pages.

Blog posts are written in [tkwsa/engineering-blog](https://github.com/tkwsa/engineering-blog). Before each build, `scripts/fetch-content.mjs` fetches its `articles/` and the site lists them with links to Zenn. At build time the site also reads the public DEV API for posts on [DEV](https://dev.to/tkwsa) and lists them in the same Blog list; if the API fails, the build logs a warning and continues without them.

## Development

Requires Node.js (see `.node-version`) and pnpm.

```sh
pnpm install
pnpm dev      # start the dev server
pnpm build    # type-check and build into dist/
pnpm lint     # Biome
```

The build clones `tkwsa/engineering-blog` into `.content/`. To preview posts you are still writing, point `CONTENT_DIR` at a local clone instead:

```sh
CONTENT_DIR=../engineering-blog pnpm dev
```
