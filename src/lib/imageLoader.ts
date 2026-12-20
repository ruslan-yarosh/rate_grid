// src/lib/imageLoader.ts
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src.includes("m.media-amazon.com") && /@\.jpg$/.test(src)) {
    return src.replace(/@\.jpg$/, `@._V1_UX${width}_.jpg`);
  }
  return src; // local and other images: served as they are
}