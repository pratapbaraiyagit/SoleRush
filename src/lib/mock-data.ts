import type { Shoe, Collection, Testimonial, InstagramPost } from './types';

export const shoes: Shoe[] = [
  {
    id: '1',
    slug: 'aero-glide-max',
    name: 'Aero-Glide Max',
    category: 'Running',
    price: 160,
    imageUrl: 'https://placehold.co/800x600/0F172A/FFFFFF',
    description: 'Experience unparalleled comfort and performance with the Aero-Glide Max. Featuring our latest cushioning technology and a breathable mesh upper, this shoe is perfect for long-distance runs and everyday wear.',
    details: [
      'Lightweight FlyKnit upper for breathability.',
      'Responsive ZoomX foam cushioning.',
      'Durable rubber outsole for superior traction.',
      'Ideal for neutral runners.'
    ],
    colors: ['#ffffff', '#000000', '#ff0000'],
    sizes: [7, 8, 9, 10, 11, 12],
    releaseDate: '2023-10-15',
  },
  {
    id: '2',
    slug: 'urban-strider-v2',
    name: 'Urban Strider v2',
    category: 'Streetwear',
    price: 120,
    imageUrl: 'https://placehold.co/800x600/F97316/FFFFFF',
    description: 'The Urban Strider v2 blends classic style with modern comfort. Its premium suede and leather upper provides a sophisticated look, while the cushioned sole ensures all-day comfort. Your perfect companion for city exploration.',
    details: [
      'Premium suede and leather construction.',
      'Padded collar for ankle support.',
      'Classic cupsole design.',
      'Versatile for casual and smart-casual looks.'
    ],
    colors: ['#334155', '#a16207', '#166534'],
    sizes: [7, 8, 9, 10, 11],
    releaseDate: '2023-11-01',
  },
  {
    id: '3',
    slug: 'terra-flex-trail',
    name: 'Terra-Flex Trail',
    category: 'Hiking',
    price: 140,
    imageUrl: 'https://placehold.co/800x600/64748B/FFFFFF',
    description: 'Conquer any terrain with the Terra-Flex Trail. Built for durability and grip, this shoe features a waterproof membrane, aggressive lugs for traction, and a rock plate for protection. Adventure awaits.',
    details: [
      'GORE-TEX waterproof membrane.',
      'Vibram MegaGrip outsole.',
      'Reinforced toe cap for protection.',
      'EVA foam midsole for stability and comfort.'
    ],
    colors: ['#4b5563', '#1e3a8a', '#84cc16'],
    sizes: [8, 9, 10, 11, 12, 13],
    releaseDate: '2023-09-20',
  },
  {
    id: '4',
    slug: 'court-classic-se',
    name: 'Court Classic SE',
    category: 'Lifestyle',
    price: 95,
    imageUrl: 'https://placehold.co/800x600/F8FAFC/0F172A',
    description: 'A timeless silhouette with a modern twist. The Court Classic SE features a clean leather upper, subtle branding, and a comfortable insole. The perfect minimalist sneaker for any occasion.',
    details: [
        'Full-grain leather upper.',
        'Ortholite insole for cushioning.',
        'Durable rubber outsole.',
        'Minimalist design.'
    ],
    colors: ['#ffffff', '#f1f5f9', '#e2e8f0'],
    sizes: [7, 8, 9, 10, 11],
    releaseDate: '2024-01-10',
  },
  {
    id: '5',
    slug: 'velocity-racer',
    name: 'Velocity Racer',
    category: 'Running',
    price: 180,
    imageUrl: 'https://placehold.co/800x600/F97316/0F172A',
    description: 'Engineered for speed, the Velocity Racer features a carbon-fiber plate and our most responsive foam to help you push your limits. Break your personal bests in style.',
    details: [
        'Full-length carbon-fiber plate for propulsion.',
        'Ultra-lightweight and responsive midsole.',
        'Single-layer mesh upper for maximum breathability.',
        'Designed for race day.'
    ],
    colors: ['#f97316', '#22c55e', '#3b82f6'],
    sizes: [8, 9, 10, 11],
    releaseDate: '2024-03-01',
  },
];

export const collections: Collection[] = [
    { id: '1', name: 'Running Essentials', imageUrl: 'https://placehold.co/600x800/0F172A/FFFFFF', link: '/collection', },
    { id: '2', name: 'Streetwear Kicks', imageUrl: 'https://placehold.co/600x800/F97316/FFFFFF', link: '/collection', },
    { id: '3', name: 'Outdoor & Trail', imageUrl: 'https://placehold.co/600x800/64748B/FFFFFF', link: '/collection', },
    { id: '4', name: 'Lifestyle Classics', imageUrl: 'https://placehold.co/600x800/F8FAFC/0F172A', link: '/collection', },
];


export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "The Aero-Glide Max are the most comfortable running shoes I've ever owned. It feels like I'm running on clouds!",
    author: 'Jenna Smith',
    title: 'Marathon Runner',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    id: 2,
    quote: "SoleRush delivers on style and quality. My Urban Striders get compliments everywhere I go. Definitely my go-to brand now.",
    author: 'Carlos Reyes',
    title: 'Fashion Blogger',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
  {
    id: 3,
    quote: "I took the Terra-Flex on a week-long trek and they were phenomenal. Great support, amazing grip, and they kept my feet dry. 10/10.",
    author: 'Aisha Khan',
    title: 'Adventurer',
    avatarUrl: 'https://placehold.co/100x100.png',
  },
];

export const instagramPosts: InstagramPost[] = [
  { id: 1, imageUrl: 'https://placehold.co/500x500/0F172A/FFFFFF', shoeId: '1' },
  { id: 2, imageUrl: 'https://placehold.co/500x500/F97316/FFFFFF', shoeId: '2' },
  { id: 3, imageUrl: 'https://placehold.co/500x500/64748B/FFFFFF', shoeId: '3' },
  { id: 4, imageUrl: 'https://placehold.co/500x500/F8FAFC/0F172A', shoeId: '4' },
  { id: 5, imageUrl: 'https://placehold.co/500x500/F97316/0F172A', shoeId: '5' },
  { id: 6, imageUrl: 'https://placehold.co/500x500/0F172A/F97316', shoeId: '1' },
];
