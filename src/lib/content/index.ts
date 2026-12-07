import type { ContentRepository } from './repository';
import { localRepository } from './adapters/local';

/**
 * Configure the active content source here.
 *
 * To move to Sanity later:
 *   import { sanityRepository } from './adapters/sanity';
 *   export const content: ContentRepository = sanityRepository;
 */
export const content: ContentRepository = localRepository;

export type { ContentRepository } from './repository';
export type * from './types';
