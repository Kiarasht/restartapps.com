import { existsSync } from 'node:fs';

/**
 * The small WebP copy of a PNG in public/ (made by scripts/optimize-images.sh), or the PNG itself when there is no
 * copy yet. The PNGs are 1-1.6 MB each; the copies are a few dozen KB, so screenshots appear without a wait.
 */
export function optimized(src: string): string {
  const webp = src.replace(/\.png$/, '.webp');
  return webp !== src && existsSync(`public${webp}`) ? webp : src;
}
