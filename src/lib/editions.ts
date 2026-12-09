// Loads past editions and finds their photos.
// Photos are picked up automatically from src/assets/gallery/<edition>/ (e.g. src/assets/gallery/13th/).
import { getCollection, type CollectionEntry } from 'astro:content';
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { url } from './url';

const photoFiles = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

export interface Photo {
  file: string;          // file name, e.g. "IMG_0012.jpg"
  src: ImageMetadata;    // original image (Astro optimizes it when rendered)
  alt: string;
  caption: string;
}

export type Edition = CollectionEntry<'editions'> & {
  photos: Photo[];
  cover?: ImageMetadata;
  coverStyle: string;    // inline CSS that frames the cover (from coverFocus / coverZoom)
  url: string;
};

function coverStyle({ coverFocus, coverZoom }: { coverFocus: string; coverZoom: number }) {
  const style = `object-position: ${coverFocus};`;
  return coverZoom > 1 ? `${style} transform-origin: ${coverFocus}; scale: ${coverZoom};` : style;
}

/** All photos of one edition, sorted by file name. */
function photosFor(entry: CollectionEntry<'editions'>): Photo[] {
  const prefix = `../assets/gallery/${entry.id}/`;
  return Object.entries(photoFiles)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, mod], i) => {
      const file = path.slice(prefix.length);
      const caption = entry.data.captions[file] ?? '';
      return {
        file,
        src: mod.default,
        caption,
        alt: caption || `Photo ${i + 1} from the ${entry.data.name}`,
      };
    });
}

/** All editions, newest first, with their photos attached. */
export async function getEditions(): Promise<Edition[]> {
  const entries = await getCollection('editions');
  return entries
    .sort((a, b) => b.data.number - a.data.number)
    .map((entry) => {
      const photos = photosFor(entry);
      const cover = photos.find((p) => p.file === entry.data.cover) ?? photos[0];
      return { ...entry, photos, cover: cover?.src, coverStyle: coverStyle(entry.data), url: url(`/past-conferences/${entry.id}`) };
    });
}

/**
 * One gallery photo by its path inside src/assets/gallery/, e.g. "13th/photo26.jpg".
 * Used for the homepage photos (conference.json). Fails the build if the file does not exist,
 * so a typo is caught before the site goes live.
 */
export function galleryPhoto(path: string): ImageMetadata | undefined {
  if (!path) return undefined;
  const mod = photoFiles[`../assets/gallery/${path}`];
  if (!mod) throw new Error(`Photo not found: src/assets/gallery/${path}`);
  return mod.default;
}

const speakerFiles = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/speakers/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
);

/** Photo of a keynote speaker: src/assets/speakers/<edition>/<file>. */
export function speakerPhoto(editionId: string, file: string): ImageMetadata | undefined {
  if (!file) return undefined;
  const mod = speakerFiles[`../assets/speakers/${editionId}/${file}`];
  if (!mod) throw new Error(`Speaker photo not found: src/assets/speakers/${editionId}/${file}`);
  return mod.default;
}

/** Public URL of a document listed in an edition's JSON (PDFs live in public/documents/<edition>/). */
export function documentUrl(editionId: string, file: string) {
  return file ? url(`/documents/${editionId}/${file}`) : '';
}

/** Large WebP version of a photo for the lightbox (never upscaled). */
export async function fullSize(src: ImageMetadata) {
  const img = await getImage({ src, width: Math.min(src.width, 1920), format: 'webp', quality: 80 });
  return img.src;
}
