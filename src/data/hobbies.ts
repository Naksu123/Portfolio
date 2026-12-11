export type HobbyEditorialLayout = 'feature-lead' | 'split-editorial' | 'gallery-plate';

export interface HobbyGalleryImage {
  src: string;
  title: string;
  location: string;
  caption: string;
  description: string;
}

export interface HobbyItem {
  id: string;
  issueNumber: string;
  title: string;
  category: string;
  location?: string;
  editorialLayout: HobbyEditorialLayout;
  description: string;
  pullQuote: string;
  /**
   * Photographs live inside public/assets/hobbies/
   */
  coverImage: string | null;
  galleryImages: HobbyGalleryImage[];
  isPlaceholder: boolean;
}

export const HOBBY_CATEGORIES = [
  'All',
  'Canlaon Scenery',
  'BREDCO Port',
  'Golden Hour Journal',
];

export const HOBBIES: HobbyItem[] = [
  {
    id: 'hobby-canlaon-ridge',
    issueNumber: '01',
    title: 'Chasing Golden Hour Over Canlaon',
    category: 'Canlaon Scenery',
    location: 'Canlaon Highlands, Negros',
    editorialLayout: 'feature-lead',
    description:
      'Stepping away from the screen to take in the sweeping highland horizon of Canlaon. Watching the sun sink behind layers of sugarcane fields and distant ridges—with warm amber clouds drifting overhead—is one of my favorite ways to slow down, reset, and appreciate Negros Island’s natural landscape.',
    pullQuote:
      '“Standing above the Canlaon valleys at sunset puts long coding days into perspective.”',
    coverImage: '/assets/hobbies/canlaon-sunset-ridge-wide.jpg',
    galleryImages: [],
    isPlaceholder: false,
  },
  {
    id: 'hobby-kanlaon-mountain',
    issueNumber: '02',
    title: 'Beneath the Clouds of Mount Kanlaon',
    category: 'Canlaon Scenery',
    location: 'Mount Kanlaon Foothills',
    editorialLayout: 'split-editorial',
    description:
      'Taking late-afternoon rides along open mountain roads where Mount Kanlaon rises behind cloud-draped slopes. Capturing the warm golden light brushing across the trees and roadside grass makes every trip feel calm and restorative.',
    pullQuote: '“Fresh highland air and golden-hour light wrapping the peak of Mount Kanlaon.”',
    coverImage: '/assets/hobbies/canlaon-mountain-golden-hour.jpg',
    galleryImages: [],
    isPlaceholder: false,
  },
  {
    id: 'hobby-bredco-port',
    issueNumber: '03',
    title: 'Golden Reflections at BREDCO Port',
    category: 'BREDCO Port',
    location: 'BREDCO Port, Bacolod City',
    editorialLayout: 'split-editorial',
    description:
      'Spending quiet evenings by the Bacolod waterfront at BREDCO Port, watching the sunset paint a shimmering ribbon of orange light across the waves while distant fishing boats and harbor silhouettes settle for the night.',
    pullQuote: '“Where the sea breeze at BREDCO Port meets the last warm light of the afternoon.”',
    coverImage: '/assets/hobbies/bredco-port-sunset.jpg',
    galleryImages: [],
    isPlaceholder: false,
  },
  {
    id: 'hobby-golden-hour-journal',
    issueNumber: '04',
    title: 'Evening Skies & Scenic Snapshots',
    category: 'Golden Hour Journal',
    location: 'Canlaon & Bacolod City',
    editorialLayout: 'gallery-plate',
    description:
      'Additional golden-hour frames captured outdoors—from tall cogon grass silhouetted against Canlaon’s glowing horizon to dusk skies settling quietly behind the evening treeline.',
    pullQuote: '“Small frames of stillness between deadlines and projects.”',
    coverImage: null,
    galleryImages: [
      {
        src: '/assets/hobbies/canlaon-cogon-sunset.jpg',
        title: 'Sunset Through the Canlaon Ridge',
        location: 'Canlaon Highlands, Negros',
        caption: 'Canlaon Ridge — Sunset framed through wild cogon grass',
        description:
          'Captured from an elevated ridge overlooking the valleys of Canlaon. Soft plumes of wild cogon grass catch the last warm rays as the sun drops into the misty highland horizon.',
      },
      {
        src: '/assets/hobbies/golden-hour-horizon.jpg',
        title: 'Last Light Over the Evening Treeline',
        location: 'Bacolod City, Negros Occidental',
        caption: 'Dusk Horizon — Final golden light behind the treeline',
        description:
          'A quiet dusk moment as dramatic evening clouds scatter warm amber tones above the dark treeline—capturing the calm transition from afternoon to night after a long day.',
      },
    ],
    isPlaceholder: false,
  },
];
