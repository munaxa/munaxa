import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

/*
 * Serve the prerendered pages from the copy made at build time instead of rendering each one
 * again on every request. Without an incremental cache every visit was a full render
 * (`x-nextjs-cache: MISS`), which ran past the Workers CPU limit and returned Cloudflare
 * error 1102 or 500 to about one visit in four (21 Dec 2026).
 * `cf:build` runs `populateCache local` so the cache files ship with the static assets.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
