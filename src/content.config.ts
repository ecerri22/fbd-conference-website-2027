// Content collections. Each past edition is one JSON file in src/content/editions/.
// The file name becomes the URL: 13th.json → /past-conferences/13th
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const person = z.object({
  name: z.string(),
  affiliation: z.string().default(''),
  // Optional: file name of a photo inside src/assets/speakers/<edition>/. Without one, initials are shown.
  photo: z.string().default(''),
});

const editions = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/editions' }),
  schema: z.object({
    number: z.number().int(),          // 13 — used for sorting (newest first)
    name: z.string(),                  // "13th International Conference"
    shortName: z.string(),             // "13th" — used on filter buttons
    year: z.string(),
    date: z.string(),
    venue: z.string().default(''),
    theme: z.string(),
    // Optional text about this edition. Leave empty to hide the "About this edition" block.
    description: z.string().default(''),
    // Optional: file name of the cover photo inside src/assets/gallery/<edition>/.
    // Leave empty to use the first photo in that folder.
    cover: z.string().default(''),
    // Optional framing of the cover in its tile. coverFocus is the point to keep in view,
    // as "horizontal% vertical%" ("50% 50%" = centre). coverZoom > 1 zooms in on that point.
    coverFocus: z.string().default('50% 50%'),
    coverZoom: z.number().min(1).default(1),
    // Book of proceedings: a site path like "/documents/13th/proceedings-13th-2026.pdf" (file in
    // public/documents/<edition>/) or a full outside link. The "Download proceedings" button
    // only appears when this is filled in.
    proceedingsUrl: z.string().default(''),
    // Small files that live in public/documents/<edition>/. Put just the file name here, e.g. "agenda.pdf".
    documents: z
      .array(z.object({ label: z.string(), file: z.string().default('') }))
      .default([]),
    keynoteSpeakers: z.array(person).default([]),
    scientificCommittee: z
      .array(z.object({ name: z.string(), affiliation: z.string().default('') }))
      .default([]),
    specialSession: z
      .object({
        title: z.string(),
        partner: z.string().default(''),
        intro: z.string().default(''),
        topicsTitle: z.string().default(''),
        topics: z.array(z.string()).default([]),
        aboutTitle: z.string().default(''),
        aboutLink: z.string().default(''),
        about: z.string().default(''),
        logos: z.array(z.object({ name: z.string(), logo: z.string() })).default([]),
      })
      .optional(),
    // Optional captions shown in the lightbox: { "IMG_0012.jpg": "Opening ceremony" }
    captions: z.record(z.string(), z.string()).default({}),
  }),
});

export const collections = { editions };
