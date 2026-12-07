import type { z } from 'astro/zod';
import type {
  aboutSchema,
  disciplineSchema,
  galleryItemSchema,
  mediaSchema,
  navItemSchema,
  projectSchema,
  siteSchema,
  socialSchema,
  timelineEntrySchema,
} from './schema';

export type Discipline = z.infer<typeof disciplineSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type Social = z.infer<typeof socialSchema>;
export type SiteSettings = z.infer<typeof siteSchema>;
export type Media = z.infer<typeof mediaSchema>;
export type Project = z.infer<typeof projectSchema>;
export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type TimelineEntry = z.infer<typeof timelineEntrySchema>;
export type About = z.infer<typeof aboutSchema>;

export type ProjectSection = Project['sections'][number];
export type Credit = Project['credits'][number];
export type Stat = About['stats'][number];
