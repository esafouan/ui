export const ASSET_VERSION = "20261207c";

/**
 * Appends a version query parameter to local image paths so updated WebP assets
 * bypass 30-day browser and CDN caches without altering frontmatter paths on disk.
 */
export function withAssetVersion(src?: string): string {
  if (!src) return "";
  if (src.startsWith("http") || src.startsWith("data:") || src.includes("?v=")) {
    return src;
  }
  return `${src}?v=${ASSET_VERSION}`;
}
