# Next.js on Docker with ISR

Next.js app containerized with **Docker**, with **Incremental Static Regeneration (ISR)** supported via the default file-based cache.

## Features

- **Next.js 16** (App Router)
- **Docker** — multi-stage build, standalone output
- **ISR** — time-based revalidation (file cache in container; use a volume for persistence across restarts if needed)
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

### 3. Docker — development (hot reload)

```bash
npm run docker:dev:build   # first time or when deps change
npm run docker:dev
```

Runs the Next.js dev server in a container with your source mounted; edits on the host trigger hot reload.

### 4. Docker — production build

```bash
npm run docker:build
npm run docker:run
```

Or with Docker Compose (prod profile):

```bash
docker compose --profile prod up app
```

App will be at [http://localhost:3000](http://localhost:3000).

## ISR in this project

- **`/posts`** — `revalidate = 60` (revalidate every 60 seconds).
- **`/posts/[id]`** — Same revalidate; uses `generateStaticParams()` for static generation of the first 10 posts.

ISR cache is stored on the container filesystem. For production with multiple replicas, consider a shared cache (e.g. Redis) or sticky sessions.

## Scripts

| Script                 | Description                        |
|------------------------|------------------------------------|
| `npm run dev`          | Next.js dev server (local)         |
| `npm run build`        | Next.js build (standalone)         |
| `npm run start`        | Run production build locally      |
| `npm run docker:dev`   | Dev server in Docker (hot reload) |
| `npm run docker:dev:build` | Build dev Docker image        |
| `npm run docker:build` | Build production Docker image     |
| `npm run docker:run`   | Run production container on :3000 |
