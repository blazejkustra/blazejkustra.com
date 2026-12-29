import type { ImageLoaderProps } from "next/image";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  return `/optimized${src}-${width}.webp`;
}
