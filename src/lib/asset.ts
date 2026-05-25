import type { StaticImageData } from 'next/image';

export function assetUrl(src: string | StaticImageData): string {
  return typeof src === 'string' ? src : src.src;
}
