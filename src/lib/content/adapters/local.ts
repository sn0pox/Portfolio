import type { ContentRepository } from '../repository';
import { about } from '../local/about';
import { gallery } from '../local/gallery';
import { projects } from '../local/projects';
import { site } from '../local/site';
import { aboutSchema, galleryItemSchema, projectSchema, siteSchema } from '../schema';

const sorted = [...projects].sort((a, b) => a.order - b.order);

if (import.meta.env.DEV) {
  siteSchema.parse(site);
  projects.forEach((project) => projectSchema.parse(project));
  gallery.forEach((item) => galleryItemSchema.parse(item));
  aboutSchema.parse(about);
}

export const localRepository: ContentRepository = {
  async getSite() {
    return site;
  },
  async getProjects() {
    return sorted;
  },
  async getFeaturedProjects() {
    return sorted.filter((project) => project.featured);
  },
  async getProject(slug) {
    return sorted.find((project) => project.slug === slug) ?? null;
  },
  async getGallery() {
    return gallery;
  },
  async getAbout() {
    return about;
  },
};
