# Next.js on Cloudflare with ISR

Next.js app deployable to **Cloudflare Workers** (via [OpenNext](https://opennext.js.org/cloudflare)) or **Docker**, with **Incremental Static Regeneration (ISR)** (R2 on Cloudflare, file cache in Docker).

## Features

- **Next.js 16** (App Router)
- **Cloudflare Workers** via `@opennextjs/cloudflare` — preview & deploy with Wrangler
- **Docker** — dev (hot reload) and production images
- **ISR** — time-based revalidation (R2 on Cloudflare; file cache in Docker)
- Example pages: `/` (home), `/posts` (ISR list), `/posts/[id]` (ISR dynamic)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Local development

```bash
npm run dev
```

### 3. R2 bucket for ISR (Cloudflare production)

ISR on Cloudflare stores the incremental cache in **R2**. To enable it:

1. In [Cloudflare Dashboard](https://dash.cloudflare.com) → R2 → Create bucket (e.g. `isr-cache`).
2. In `wrangler.jsonc`, uncomment the `r2_buckets` block and set `bucket_name` to your bucket name.

Without R2, the app still builds and runs; ISR caching will use fallback behavior.

### 4. Docker — development (hot reload)

```bash
npm run docker:dev:build   # first time or when deps change
npm run docker:dev
```

Runs the Next.js dev server in a container with your source mounted; edits on the host trigger hot reload.

### 5. Docker — production build

```bash
npm run docker:build
npm run docker:run
```

Or: `docker compose --profile prod up app`

### 6. Cloudflare — preview & deploy

**Preview** (production-like Workers runtime locally):

```bash
npm run preview
```

If you see *"Could not find compiled Open Next config"*, run `npm run build:cf` once, then `opennextjs-cloudflare preview`.

**Deploy** to Cloudflare Workers:

```bash
npm run deploy
```

Requires [Wrangler login](https://developers.cloudflare.com/workers/wrangler/configuration/) (`npx wrangler login`) and a Cloudflare account.

App will be at [http://localhost:3000](http://localhost:3000) (local/preview/Docker).

## ISR in this project

- **`/posts`** — `revalidate = 60` (revalidate every 60 seconds).
- **`/posts/[id]`** — Same revalidate; uses `generateStaticParams()` for static generation of the first 10 posts.

On Cloudflare, use R2 for the incremental cache (see above). For on-demand revalidation (e.g. webhook or Server Action), you can add D1 or Durable Objects for the tag cache — see [OpenNext Caching](https://opennext.js.org/cloudflare/caching). In Docker, ISR uses the container filesystem; for multiple replicas, consider a shared cache or sticky sessions.

## Scripts

| Script                   | Description                              |
|--------------------------|------------------------------------------|
| `npm run dev`            | Next.js dev server (local)               |
| `npm run build`          | Next.js build (standalone, for Docker)   |
| `npm run build:cf`       | OpenNext build for Cloudflare (`.open-next/`) |
| `npm run start`          | Run production build locally             |
| `npm run preview`        | Cloudflare build + local Workers preview |
| `npm run deploy`         | Cloudflare build + deploy to Workers     |
| `npm run cf-typegen`     | Generate Cloudflare env types            |
| `npm run docker:dev`     | Dev server in Docker (hot reload)        |
| `npm run docker:dev:build` | Build dev Docker image                 |
| `npm run docker:build`   | Build production Docker image            |
| `npm run docker:run`     | Run production container on :3000        |

## References

- [Next.js on Cloudflare (Workers)](https://developers.cloudflare.com/pages/framework-guides/nextjs/ssr/get-started)
- [OpenNext for Cloudflare](https://opennext.js.org/cloudflare)
- [OpenNext Caching (ISR)](https://opennext.js.org/cloudflare/caching)
