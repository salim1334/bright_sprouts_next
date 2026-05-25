import type { SiteContent } from '@/types/site-content';
import { DEFAULT_SITE_THEME, isSiteTheme } from '@/lib/content/themes';

export const DEFAULT_SITE_CONTENT: SiteContent = {
  theme: DEFAULT_SITE_THEME,
  seo: {
    title: 'Bright Sprouts Learning | High-Quality Daycare in Aurora, Colorado',
    description:
      'Bright Sprouts Learning provides safe, nurturing daycare and early learning for infants and toddlers in Aurora, Colorado near Fitzsimons Innovation Campus.',
    siteUrl: 'https://www.brightsproutslearning.com',
  },
  hero: {
    slides: [
      {
        title: 'Welcome to Bright Sprouts Learning',
        subtitle:
          'Quality daycare and early learning in Aurora, Colorado — nurturing young minds every day.',
        backgroundImage: '/images/slide1.jpg',
        ctaText: 'Contact us',
        ctaLink: '#contact',
      },
      {
        title: 'Convenient for Parents',
        subtitle:
          'Located near Fitzsimons Innovation Campus and Anschutz Medical Campus for busy families.',
        backgroundImage: '/images/slide2.jpg',
        ctaText: 'Contact us',
        ctaLink: '#contact',
      },
      {
        title: 'Play-Based Learning',
        subtitle:
          'Hands-on activities that support early development through play, exploration, and social interaction.',
        backgroundImage: '/images/slide3.jpg',
        ctaText: 'Contact us',
        ctaLink: '#contact',
      },
      {
        title: 'Convenient for Parents',
        subtitle:
          'Serving families in Aurora, Stapleton, Central Park, and surrounding areas.',
        backgroundImage: '/images/slide4.jpg',
        ctaText: 'Contact us',
        ctaLink: '#contact',
      },
    ],
  },
  services: {
    title: 'Our Program',
    subtitle: 'Discover our Daycare',
    mainText:
      'At Bright Sprouts Learning, we provide a safe, engaging, and nurturing space where children explore, learn, and grow. Our daycare is designed to support early development through play-based learning, social interaction, and hands-on activities.',
    description:
      'We welcome families from Aurora and the surrounding communities who want a trusted partner in their child\'s early education.',
    illustrationImage: '/images/services.png',
    ctaText: 'Contact us',
    programs: [
      {
        id: 'infant',
        title: 'Infant Care (8 Weeks - 18 Months)',
        description: 'Personalized care for our youngest learners.',
        bullets: [
          'Sensory-rich experiences to promote cognitive and emotional development.',
          'Personalized attention from highly trained caregivers.',
          'Daily communication with parents through reports and updates.',
        ],
        image: '/images/service1.jpg',
      },
      {
        id: 'toddler',
        title: 'Toddler Program (18 - 36 Months)',
        description: 'Active learning in a safe, engaging environment.',
        bullets: [
          'Preschool readiness program with early literacy, STEM, and social-emotional learning.',
          'Hands-on activities fostering problem-solving, independence, and confidence.',
          'Safe and engaging learning environment tailored for active toddlers.',
        ],
        image: '/images/service2.jpg',
      },
      {
        id: 'babies',
        title: 'Babies & Toddlers',
        description: 'Programs designed for every stage of early childhood.',
        bullets: [
          'Age-appropriate routines and learning experiences.',
          'Warm, responsive care from experienced educators.',
          'A foundation for lifelong learning and curiosity.',
        ],
        image: '/images/service3.jpg',
      },
    ],
  },
  callout: {
    title: 'Schedule A Tour',
    description:
      'Experience our nurturing environment firsthand! Schedule a visit to explore our classrooms, meet our educators, and learn how we support your child\'s growth through play-based learning.',
    buttonText: 'Schedule a Tour!',
    buttonLink: '#tour-booking',
  },
  about: {
    title: 'About Us',
    philosophyTitle: 'About our Daycare',
    philosophyParagraphs: [
      'Trusted childcare center near Fitzsimons Innovation Campus, providing high-quality early education for infants and toddlers.',
      'Located in an expanding AIR Communities apartment complex, ensuring a safe, secure, and accessible facility.',
      'Serving families in Aurora, Stapleton, Central Park, and surrounding areas.',
      'Convenient for medical professionals and hospital employees at UCHealth, Children\'s Hospital Colorado, and the VA Hospital.',
    ],
    image: '/images/about1.jpg',
    features: [
      {
        id: 'infant-care',
        title: 'Infant Care',
        description:
          'Personalized care and sensory-rich experiences for early brain development.',
        iconClass: 'flaticon-person-1',
      },
      {
        id: 'safety',
        title: 'Safety First',
        description:
          'Experienced & CPR-certified educators specializing in infant and toddler development.',
        iconClass: 'flaticon-school',
      },
      {
        id: 'convenient',
        title: 'Convenient for families',
        description:
          'Commuting to Fitzsimons Innovation Campus and Anschutz Medical Campus.',
        iconClass: 'flaticon-game',
      },
      {
        id: 'infrastructure',
        title: 'Infrastructure',
        description:
          'Equipped with modern, high-quality resources to enhance the learning experience.',
        iconClass: 'flaticon-game',
      },
      {
        id: 'staff',
        title: 'Experienced Staff',
        description:
          'Led by skilled educators dedicated to nurturing each child\'s potential.',
        iconClass: 'flaticon-fruit',
      },
      {
        id: 'location',
        title: 'Location & Accessibility',
        description:
          'Conveniently located with accessible childcare options, welcoming Fitzsimons Innovation Campus employees and all families eager to join us.',
        iconClass: 'flaticon-two',
      },
    ],
    testimonialsEnabled: true,
    testimonialsTitle: 'What Parents Think',
    testimonials: [
      {
        id: '1',
        quote:
          'Bright Sprouts has been wonderful for our family. The staff is caring and communicative.',
        author: 'Parent, Aurora',
        image: '/images/testimonial1.jpg',
      },
      {
        id: '2',
        quote:
          'We love the play-based approach and how our child has grown socially and emotionally.',
        author: 'Parent, Stapleton',
        image: '/images/testimonial2.jpg',
      },
      {
        id: '3',
        quote:
          'Convenient location near work and a warm, safe environment we trust every day.',
        author: 'Parent, Central Park',
        image: '/images/testimonial3.jpg',
      },
    ],
  },
  team: {
    title: 'Why Choose Us?',
    heading: 'Growing Minds in a Nurturing Space',
    description:
      'Bright Sprouts Learning is more than daycare — we create a welcoming place where little ones build confidence, friendship, and curiosity through guided play, outdoor time, and caring routines every day.',
    mainImage: '/images/kids.jpg',
    highlights: [
      {
        id: 'staff',
        title: 'Experienced Educators',
        description:
          'CPR-certified teachers who specialize in infant and toddler development.',
        iconClass: 'flaticon-person-1',
      },
      {
        id: 'safety',
        title: 'Safety First',
        description:
          'Secure facility with attentive care and age-appropriate routines every day.',
        iconClass: 'flaticon-school',
      },
      {
        id: 'learning',
        title: 'Play-Based Learning',
        description:
          'Hands-on activities that support social, emotional, and early academic growth.',
        iconClass: 'flaticon-game',
      },
      {
        id: 'location',
        title: 'Convenient Location',
        description:
          'Near Fitzsimons Innovation Campus and Anschutz Medical Campus for working parents.',
        iconClass: 'flaticon-two',
      },
    ],
  },
  activities: {
    title: 'Our Activities',
    categories: [
      {
        id: 'cognitive',
        title: 'Cognitive & Learning Activities',
        items: [
          'Storytime & Reading',
          'Simple Math & Counting Games',
          'Puzzles & Sorting Games',
          'STEM Activities',
        ],
        image: '/images/activity1.jpg',
      },
      {
        id: 'physical',
        title: 'Physical Development & Movement',
        items: [
          'Outdoor Play & Free Play',
          'Dance & Music Time',
          'Obstacle Courses & Balancing Games',
        ],
        image: '/images/activity2.jpg',
      },
      {
        id: 'daily',
        title: 'Daily Life & Practical Skills',
        items: ['Gardening & Nature Exploration', 'Basic Hygiene & Self-Care Routines'],
        image: '/images/activity3.jpg',
      },
    ],
  },
  gallery: {
    title: 'Gallery',
    items: [
      { id: '1', title: 'Fun Day Celebration', alt: 'Children playing', image: '/images/gallery1.jpg', category: 'events' },
      { id: '2', title: 'Modern Classroom', alt: 'Classroom facilities', image: '/images/gallery2.jpg', category: 'facilities' },
      { id: '3', title: 'Playground', alt: 'Playground equipment', image: '/images/gallery3.jpg', category: 'facilities' },
      { id: '4', title: 'Art Day', alt: 'Art activity', image: '/images/gallery4.jpg', category: 'events' },
      { id: '5', title: 'Story Time', alt: 'Reading time', image: '/images/gallery5.jpg', category: 'events' },
      { id: '6', title: 'Outdoor Fun', alt: 'Outdoor play', image: '/images/gallery6.jpg', category: 'events' },
      { id: '7', title: 'Music Class', alt: 'Music class', image: '/images/gallery7.jpg', category: 'events' },
      { id: '8', title: 'Healthy Meals', alt: 'Lunch time', image: '/images/gallery8.jpg', category: 'facilities' },
      { id: '9', title: 'Rest Area', alt: 'Nap time', image: '/images/gallery9.jpg', category: 'facilities' },
      { id: '10', title: 'Science Day', alt: 'Science activity', image: '/images/gallery10.jpg', category: 'events' },
      { id: '11', title: 'Class Photo', alt: 'Group photo', image: '/images/gallery11.jpg', category: 'events' },
      { id: '12', title: 'Garden', alt: 'Garden', image: '/images/gallery12.jpg', category: 'facilities' },
    ],
  },
  blog: {
    title: 'Our Blog',
    enabled: false,
    posts: [],
  },
  contact: {
    ctaTitle: 'Get more Information',
    ctaDescription:
      'Learn more about Bright Sprouts Learning — our programs, hours, and enrollment process.',
    email: 'info@brightsproutslearning.com',
    phone: '303-414-9984',
    address: '2101 North Ursula Street, Aurora, CO 80045',
    mapLat: 39.749272,
    mapLng: -104.837577,
    mapsUrl: 'https://maps.app.goo.gl/XJu42t2hjtYXryRq7',
  },
  footer: {
    newsletterTitle: 'Sign our Newsletter',
    openingHoursTitle: 'Opening Hours:',
    weekdayLabel: 'Monday to Friday',
    weekdayHours: '7 a.m. to 7 p.m.',
    weekendLabel: 'Weekends / Holidays',
    copyright: 'Bright Sprouts Learning',
  },
  career: {
    enabled: true,
    title: 'Career',
    description:
      'We\'re always looking for passionate individuals to join our dedicated team. If you\'re interested in a fulfilling career with us, please fill out the form below.',
  },
};

export function mergeWithDefaults(partial: Partial<SiteContent>): SiteContent {
  const partialAbout = partial.about as
    | (Partial<SiteContent['about']> & { carouselImages?: string[] })
    | undefined;

  const about: SiteContent['about'] = {
    ...DEFAULT_SITE_CONTENT.about,
    ...partialAbout,
    image:
      partialAbout?.image ??
      partialAbout?.carouselImages?.[0] ??
      DEFAULT_SITE_CONTENT.about.image,
    testimonialsEnabled:
      partialAbout?.testimonialsEnabled ?? DEFAULT_SITE_CONTENT.about.testimonialsEnabled,
    testimonials:
      partialAbout?.testimonials && partialAbout.testimonials.length > 0
        ? partialAbout.testimonials
        : DEFAULT_SITE_CONTENT.about.testimonials,
  };

  const partialTeam = partial.team as
    | (Partial<SiteContent['team']> & { members?: unknown[] })
    | undefined;

  const team: SiteContent['team'] = {
    title: partialTeam?.title ?? DEFAULT_SITE_CONTENT.team.title,
    heading: partialTeam?.heading ?? DEFAULT_SITE_CONTENT.team.heading,
    description: partialTeam?.description ?? DEFAULT_SITE_CONTENT.team.description,
    mainImage: partialTeam?.mainImage ?? DEFAULT_SITE_CONTENT.team.mainImage,
    highlights:
      partialTeam?.highlights && partialTeam.highlights.length > 0
        ? partialTeam.highlights
        : DEFAULT_SITE_CONTENT.team.highlights,
  };

  return {
    ...DEFAULT_SITE_CONTENT,
    ...partial,
    theme: partial.theme && isSiteTheme(partial.theme) ? partial.theme : DEFAULT_SITE_THEME,
    seo: { ...DEFAULT_SITE_CONTENT.seo, ...partial.seo },
    hero: { ...DEFAULT_SITE_CONTENT.hero, ...partial.hero },
    services: { ...DEFAULT_SITE_CONTENT.services, ...partial.services },
    callout: {
      ...DEFAULT_SITE_CONTENT.callout,
      ...partial.callout,
      buttonLink:
        !partial.callout?.buttonLink || partial.callout.buttonLink === '#contact'
          ? DEFAULT_SITE_CONTENT.callout.buttonLink
          : partial.callout.buttonLink,
    },
    about,
    team,
    activities: { ...DEFAULT_SITE_CONTENT.activities, ...partial.activities },
    gallery: { ...DEFAULT_SITE_CONTENT.gallery, ...partial.gallery },
    blog: { ...DEFAULT_SITE_CONTENT.blog, ...partial.blog },
    contact: (() => {
      const partialContact = partial.contact;
      const usesLegacyMapPin =
        partialContact?.mapLat === 39.7756 && partialContact?.mapLng === -104.8154;

      return {
        ...DEFAULT_SITE_CONTENT.contact,
        ...partialContact,
        mapLat: usesLegacyMapPin
          ? DEFAULT_SITE_CONTENT.contact.mapLat
          : (partialContact?.mapLat ?? DEFAULT_SITE_CONTENT.contact.mapLat),
        mapLng: usesLegacyMapPin
          ? DEFAULT_SITE_CONTENT.contact.mapLng
          : (partialContact?.mapLng ?? DEFAULT_SITE_CONTENT.contact.mapLng),
        mapsUrl: partialContact?.mapsUrl ?? DEFAULT_SITE_CONTENT.contact.mapsUrl,
      };
    })(),
    footer: { ...DEFAULT_SITE_CONTENT.footer, ...partial.footer },
    career: { ...DEFAULT_SITE_CONTENT.career, ...partial.career },
  };
}
