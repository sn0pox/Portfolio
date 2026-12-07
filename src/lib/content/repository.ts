import type { About, GalleryItem, Project, SiteSettings } from './types';

/**
 * The single boundary between the site and its content.
 *
 * Today this is backed by typed local modules (`adapters/local.ts`).
 * Swapping in Sanity, Contentful or a database means writing another
 * adapter with the same shape — no component or page changes.
 */
export interface ContentRepository {
  getSite(): Promise<SiteSettings>;
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProject(slug: string): Promise<Project | null>;
  getGallery(): Promise<GalleryItem[]>;
  getAbout(): Promise<About>;
}
