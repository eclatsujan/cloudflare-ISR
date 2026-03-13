import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

/**
 * ISR (Incremental Static Regeneration) on Cloudflare uses R2 for the
 * incremental cache. Ensure wrangler.jsonc has an R2 bucket binding
 * named NEXT_INC_CACHE_R2_BUCKET for production.
 */
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
