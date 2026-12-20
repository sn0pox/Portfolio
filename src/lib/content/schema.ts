import { z } from 'astro/zod';
import type { ImageMetadata } from 'astro';

const image = z.custom<ImageMetadata>(
  (value) =>
    typeof value === 'object' &&
    value !== null &&
    'src' in value &&
    'width' in value &&
    'height' in value,
);

export const mediaSchema = z.object({
  src: image,
  alt: z.string().min(1),
  caption: z.string().optional(),
});

export const disciplineSchema = z.enum(['hardware', 'software', 'web', 'brand', 'motion', '3d']);

export const navItemSchema = z.object({
  label: z.string(),
  href: z.string(),
});

export const socialSchema = z.object({
  label: z.string(),
  handle: z.string(),
  href: z.url(),
});

export const siteSchema = z.object({
  name: z.string(),
  firstName: z.string(),
  codename: z.string(),
  role: z.string(),
  tagline: z.string(),
  description: z.string(),
  email: z.email(),
  location: z.string(),
  city: z.string(),
  timezone: z.string(),
  url: z.url(),
  nav: z.array(navItemSchema),
  socials: z.array(socialSchema),
});

export const projectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  year: z.string(),
  client: z.string(),
  role: z.string(),
  summary: z.string(),
  intro: z.string(),
  tags: z.array(z.string()),
  disciplines: z.array(disciplineSchema),
  cover: image,
  gallery: z.array(mediaSchema),
  featured: z.boolean(),
  order: z.number(),
  palette: z.object({
    bg: z.string(),
    fg: z.string(),
  }),
  sections: z.array(
    z.object({
      heading: z.string(),
      body: z.array(z.string()),
    }),
  ),
  stack: z.array(z.string()),
  credits: z.array(
    z.object({
      role: z.string(),
      name: z.string(),
    }),
  ),
  liveUrl: z.url().optional(),
});

export const galleryItemSchema = mediaSchema.extend({
  location: z.string(),
  year: z.string(),
});

export const timelineEntrySchema = z.object({
  year: z.string(),
  title: z.string(),
  org: z.string(),
  note: z.string().optional(),
});

export const aboutSchema = z.object({
  headline: z.string(),
  intro: z.string(),
  bio: z.array(z.string()),
  portrait: image,
  portraitAlt: z.string(),
  timeline: z.array(timelineEntrySchema),
  tools: z.array(z.string()),
  recognition: z.array(z.string()),
  stats: z.array(
    z.object({
      value: z.string(),
      label: z.string(),
    }),
  ),
});
