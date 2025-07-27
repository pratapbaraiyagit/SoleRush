export interface Shoe {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  imageUrl: string;
  description: string;
  details: string[];
  colors: string[];
  sizes: number[];
  releaseDate: string;
}

export interface Collection {
  id: string;
  name: string;
  imageUrl: string;
  link: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  title: string;
  avatarUrl: string;
}

export interface InstagramPost {
  id: number;
  imageUrl: string;
  shoeId: string;
}
