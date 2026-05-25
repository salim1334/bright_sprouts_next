import type { SiteTheme } from '@/lib/content/themes';

export interface HeroSlide {
  title: string;
  subtitle: string;
  backgroundImage: string;
  ctaText: string;
  ctaLink: string;
}

export interface ProgramCard {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  iconClass: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  image: string;
}

export interface WhyChooseHighlight {
  id: string;
  title: string;
  description: string;
  iconClass: string;
}

export interface ActivityCategory {
  id: string;
  title: string;
  items: string[];
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  alt: string;
  image: string;
  category: 'events' | 'facilities';
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  image: string;
  link: string;
}

export interface SiteContent {
  theme: SiteTheme;
  seo: {
    title: string;
    description: string;
    siteUrl: string;
  };
  hero: {
    slides: HeroSlide[];
  };
  services: {
    title: string;
    subtitle: string;
    mainText: string;
    description: string;
    illustrationImage: string;
    programs: ProgramCard[];
    ctaText: string;
  };
  callout: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
  about: {
    title: string;
    philosophyTitle: string;
    philosophyParagraphs: string[];
    image: string;
    features: FeatureCard[];
    testimonialsEnabled: boolean;
    testimonialsTitle: string;
    testimonials: Testimonial[];
  };
  team: {
    title: string;
    heading: string;
    description: string;
    mainImage: string;
    highlights: WhyChooseHighlight[];
  };
  activities: {
    title: string;
    categories: ActivityCategory[];
  };
  gallery: {
    title: string;
    items: GalleryItem[];
  };
  blog: {
    title: string;
    enabled: boolean;
    posts: BlogPost[];
  };
  contact: {
    ctaTitle: string;
    ctaDescription: string;
    email: string;
    phone: string;
    address: string;
    mapLat: number;
    mapLng: number;
    mapsUrl: string;
  };
  footer: {
    newsletterTitle: string;
    openingHoursTitle: string;
    weekdayLabel: string;
    weekdayHours: string;
    weekendLabel: string;
    copyright: string;
  };
  career: {
    enabled: boolean;
    title: string;
    description: string;
  };
}
