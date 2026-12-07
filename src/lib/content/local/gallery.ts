import type { GalleryItem } from '../types';
import gallery01 from '../../../assets/gallery/01.jpg';
import gallery02 from '../../../assets/gallery/02.jpg';
import gallery03 from '../../../assets/gallery/03.jpg';
import gallery04 from '../../../assets/gallery/04.jpg';
import gallery05 from '../../../assets/gallery/05.jpg';

export const gallery: GalleryItem[] = [
  {
    src: gallery01,
    alt: 'Close-up of moss and small leaves on a forest floor',
    caption: 'Understory',
    location: 'Sintra, PT',
    year: '2025',
  },
  {
    src: gallery02,
    alt: 'A curved concrete staircase seen from below',
    caption: 'Concrete spiral',
    location: 'Lisbon, PT',
    year: '2024',
  },
  {
    src: gallery03,
    alt: 'Snow-covered mountains beneath a star-filled sky',
    caption: 'Night traverse',
    location: 'Picos de Europa, ES',
    year: '2025',
  },
  {
    src: gallery04,
    alt: 'Sunlight falling across a quiet studio interior',
    caption: 'Studio, second light',
    location: 'Lisbon, PT',
    year: '2024',
  },
  {
    src: gallery05,
    alt: 'New green growth against a soft, out-of-focus background',
    caption: 'New growth',
    location: 'Alentejo, PT',
    year: '2026',
  },
];
