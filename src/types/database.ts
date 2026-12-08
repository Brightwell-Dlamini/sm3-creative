export interface SiteSettings {
  id: string;
  company_name: string;
  tagline: string | null;
  phone_primary: string | null;
  phone_secondary: string | null;
  email: string | null;
  location: string | null;
  whatsapp_number: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
  logo_url: string | null;
  philosophy_title: string | null;
  philosophy_body: string | null;
  updated_at?: string;
}

export interface MediaAsset {
  id: string;
  key: string;
  title: string | null;
  description: string | null;
  url: string;
  alt_text: string | null;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string | null;
  description: string | null;
  detailed_info: string | null;
  client: string | null;
  project_date: string | null;
  services: string[];
  main_image_url: string | null;
  gallery_urls: string[];
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  cta: string | null;
  color: string;
  icon_name: string;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Client {
  id: string;
  name: string;
  logo_url: string | null;
  sort_order: number;
  is_published: boolean;
  created_at?: string;
}

/** Fallback values used when Supabase is not configured or offline */
export const FALLBACK_SETTINGS: SiteSettings = {
  id: 'fallback',
  company_name: 'SM3 Creative',
  tagline: 'Talent Harnessed Brings Forth Catastrophic Excellence.',
  phone_primary: '(+268) 7812 1769',
  phone_secondary: '(+268) 7912 1769',
  email: 'marketing@sm3-creative.com',
  location: 'Bosco, Manzini, The Kingdom of Eswatini',
  whatsapp_number: '26878121769',
  instagram_url: null,
  facebook_url: null,
  linkedin_url: null,
  logo_url: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMTUwIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgZmlsbD0ibm9uZSIvPjx0ZXh0IHg9IjUwJSIgeT0iODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSIxMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9ImJsYWNrIj5TTTM8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSIxMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iYmxhY2siIGxldHRlci1zcGFjaW5nPSIwLjNlbSI+VEhFIENSRUFUSVZFIEVOVElUWTwvdGV4dD48L3N2Zz4=',
  philosophy_title: 'WE DESIGN THE FUTURE OF YOUR BRAND.',
  philosophy_body: 'SM3 Creative represents the intersection of analytical precision and unbridled creativity. We are not merely an agency; we are architects of digital perception, crafting narratives that resonate with the modern consumer while driving measurable commercial success. Our methodology is rooted in the belief that every brand has a unique pulse. We find it, we amplify it, and we ensure it resonates across the global digital landscape.',
};

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Oryx Restaurant',
    tag: 'Brand Identity & Interior',
    description: "A complete visual overhaul for Eswatini's premium dining destination.",
    detailed_info: 'We transformed the Oryx brand by blending traditional Eswatini aesthetics with modern luxury. The project involved a complete redesign of all branded materials, including wall murals, window treatments, custom signage, and exclusive wallpaper designs for the Gables Shopping Center location. Our goal was to create an immersive dining experience that starts the moment a guest sees the entrance.',
    client: 'Oryx Dining Group',
    project_date: 'Oct 2025',
    services: ['Brand Strategy', 'Interior Design', 'Print Media'],
    main_image_url: 'https://picsum.photos/seed/oryx-restaurant/800/600',
    gallery_urls: [],
    is_published: true,
    sort_order: 1,
  },
  {
    id: '2',
    title: 'Eswatini Biggest Braai',
    tag: 'Event Management',
    description: "Managing the digital footprint of the nation's most celebrated culinary event.",
    detailed_info: 'For the 2026 edition of the Biggest Braai, SM3 took over full event coverage and digital strategy. We focused on high-impact photography and a social media campaign that generated record-breaking engagement. Our strategy turned the event into a trending topic across the region, successfully bridging the gap between physical attendance and digital community building.',
    client: 'National Braai Committee',
    project_date: 'Aug 2026',
    services: ['Social Media Strategy', 'Event Photography', 'PR Management'],
    main_image_url: 'https://picsum.photos/seed/biggest-braai/800/600',
    gallery_urls: [],
    is_published: true,
    sort_order: 2,
  },
  {
    id: '3',
    title: 'The Gables',
    tag: 'Digital Footprint',
    description: 'Strategic social media management for a premier retail hub.',
    detailed_info: "The Gables Shopping Center required a digital presence as vibrant as its physical location. SM3 developed a multi-channel content strategy that highlighted tenants while building the mall's brand as a community center. Through consistent, high-quality content and targeted local advertising, we increased daily foot traffic attribution from digital channels by 35% in just six months.",
    client: 'Eswatini Retail Properties',
    project_date: 'Ongoing',
    services: ['Content Management', 'Paid Ads', 'Community Management'],
    main_image_url: 'https://picsum.photos/seed/shopping-mall/800/600',
    gallery_urls: [],
    is_published: true,
    sort_order: 3,
  },
  {
    id: '4',
    title: 'Exhibition Stands',
    tag: 'Design & Build',
    description: 'Architecting physical spaces that command attention and drive conversion.',
    detailed_info: "Our work at major regional trade fairs involved designing and constructing exhibition sections for Trade and Transport departments. These weren't just booths; they were strategic environments designed to facilitate professional networking. We combined modular construction with high-end digital displays to create stands that were both functional and visually arresting.",
    client: 'Dept. of Trade & Transport',
    project_date: 'June 2025',
    services: ['Space Architecture', '3D Design', 'On-site Execution'],
    main_image_url: 'https://picsum.photos/seed/exhibition-booth/800/600',
    gallery_urls: [],
    is_published: true,
    sort_order: 4,
  },
];

export const FALLBACK_ASSETS: Record<string, string> = {
  hero: 'https://picsum.photos/seed/sm3-head-tech/1920/1080',
  about: 'https://picsum.photos/seed/kintsugi-hand/800/800',
  editorial: 'https://picsum.photos/seed/editorial-office/800/1200',
  case_study_oryx: 'https://picsum.photos/seed/oryx-restaurant/800/600',
  case_study_braai: 'https://picsum.photos/seed/biggest-braai/800/600',
  case_study_gables: 'https://picsum.photos/seed/shopping-mall/800/600',
  case_study_exhibition: 'https://picsum.photos/seed/exhibition-booth/800/600',
  team_placeholder: 'https://picsum.photos/seed/team/400/400',
  logo_main: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgMTUwIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjE1MCIgZmlsbD0ibm9uZSIvPjx0ZXh0IHg9IjUwJSIgeT0iODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjkwMCIgZm9udC1zaXplPSIxMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9ImJsYWNrIj5TTTM8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSIxMjAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC13ZWlnaHQ9IjYwMCIgZm9udC1zaXplPSIyMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iYmxhY2siIGxldHRlci1zcGFjaW5nPSIwLjNlbSI+VEhFIENSRUFUSVZFIEVOVElUWTwvdGV4dD48L3N2Zz4=',
};
