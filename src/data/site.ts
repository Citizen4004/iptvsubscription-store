export const SITE = {
  name: 'IPTV Subscription',
  domain: 'https://iptvsubscription.store',
  hostname: 'iptvsubscription.store',
  lang: 'en-US',
  areaServed: 'United States',
  currency: 'USD',
  phoneDisplay: '+1 (209) 755-9199',
  whatsappDigits: '12097559199',
  email: 'contatc@iptvsubscription.store',
  lastUpdated: new Date().toISOString().slice(0, 10),
  description:
    'IPTV Subscription offers Standard and Premium live TV and VOD plans for US viewers with instant WhatsApp activation, M3U and MAG format support, AntiFreeze servers, and a free trial.',
};

export function waPlanUrl(duration: string, planName: 'Standard' | 'Premium', devices: number): string {
  const label = devices === 1 ? '1 Device' : `${devices} Devices`;
  const msg = `Hello ${SITE.name} 👋\nI would like to subscribe to your ${duration} ${planName} plan (${label}).`;
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(msg)}`;
}

export function waTrialUrl(): string {
  const msg = `Hello ${SITE.name} 👋\nI would like to get a free trial!`;
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(msg)}`;
}

export function waSupportUrl(): string {
  const msg = `Hello ${SITE.name} 👋\nI would like to know more about your service.`;
  return `https://wa.me/${SITE.whatsappDigits}?text=${encodeURIComponent(msg)}`;
}

export interface PlanDurationRow {
  duration: string;
  shortLabel: string;
  badge: string;
  isBestValue: boolean;
  perMonth: string;
  prices: [number, number, number, number, number]; // 1 to 5 devices
}

export interface PlanConfig {
  id: 'standard' | 'premium';
  name: 'Standard' | 'Premium';
  tagline: string;
  channelCount: string;
  vodCount: string;
  quality: string;
  startingPrice: number;
  yearlyPrice: number;
  features: string[];
  durations: PlanDurationRow[];
}

export const PLANS: Record<'standard' | 'premium', PlanConfig> = {
  standard: {
    id: 'standard',
    name: 'Standard',
    tagline: 'Balanced live TV and on-demand streaming in FHD & HD across worldwide channels.',
    channelCount: '+17K',
    vodCount: '+100K',
    quality: 'FHD & HD',
    startingPrice: 13.99,
    yearlyPrice: 64.99,
    features: [
      '+17K Worldwide Channels',
      '+100K Movies and TV Shows',
      'FHD & HD Channels',
      'Instant Activation!',
      'Free update (TVs and VODs)',
      'AntiFreeze Technology',
      'TV Guide (EPG)',
      'M3U & MAG Format',
      '99% Uptime Servers',
      'Worldwide Access',
    ],
    durations: [
      {
        duration: '1 Month',
        shortLabel: '1 Mo',
        badge: 'Starting from',
        isBestValue: false,
        perMonth: '',
        prices: [13.99, 24.99, 33.99, 41.99, 53.99],
      },
      {
        duration: '3 Months',
        shortLabel: '3 Mo',
        badge: 'SAVE 25%',
        isBestValue: false,
        perMonth: '$9.66/mo',
        prices: [28.99, 48.99, 63.99, 78.99, 96.99],
      },
      {
        duration: '6 Months',
        shortLabel: '6 Mo',
        badge: 'SAVE 45%',
        isBestValue: false,
        perMonth: '$7.50/mo',
        prices: [44.99, 74.99, 94.99, 119.99, 134.99],
      },
      {
        duration: '12 Months',
        shortLabel: '12 Mo',
        badge: 'SAVE 60%',
        isBestValue: true,
        perMonth: '$5.42/mo',
        prices: [64.99, 94.99, 124.99, 159.99, 184.99],
      },
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    tagline: 'Our widest channel lineup and VOD catalog with 4K, FHD & HD playback.',
    channelCount: '+33K',
    vodCount: '+120K',
    quality: '4K, FHD & HD',
    startingPrice: 16.99,
    yearlyPrice: 79.99,
    features: [
      '+33K Worldwide Channels',
      '+120K Movies and TV Shows',
      '4K, FHD & HD Channels',
      'Instant Activation!',
      'Free update (TVs and VODs)',
      'AntiFreeze Technology',
      'TV Guide (EPG)',
      'M3U & MAG Format',
      '99% Uptime Servers',
      'Worldwide Access',
    ],
    durations: [
      {
        duration: '1 Month',
        shortLabel: '1 Mo',
        badge: 'Starting from',
        isBestValue: false,
        perMonth: '',
        prices: [16.99, 27.99, 36.99, 44.99, 56.99],
      },
      {
        duration: '3 Months',
        shortLabel: '3 Mo',
        badge: 'SAVE 25%',
        isBestValue: false,
        perMonth: '$11.66/mo',
        prices: [34.99, 54.99, 69.99, 84.99, 102.99],
      },
      {
        duration: '6 Months',
        shortLabel: '6 Mo',
        badge: 'SAVE 45%',
        isBestValue: false,
        perMonth: '$9.17/mo',
        prices: [54.99, 84.99, 109.99, 129.99, 154.99],
      },
      {
        duration: '12 Months',
        shortLabel: '12 Mo',
        badge: 'SAVE 60%',
        isBestValue: true,
        perMonth: '$6.67/mo',
        prices: [79.99, 129.99, 159.99, 189.99, 224.99],
      },
    ],
  },
};

export const BLOG_CATEGORIES = [
  { slug: 'setup-guides', name: 'Setup Guides', description: 'Checklists, activation steps, and device configuration tutorials.' },
  { slug: 'apps-players', name: 'Apps & Players', description: 'Independent reviews and comparisons of IPTV player apps and hardware.' },
  { slug: 'troubleshooting', name: 'Troubleshooting', description: 'Practical fixes for buffering, EPG gaps, login errors, and playlist loading.' },
  { slug: 'plans-guides', name: 'Plans & Buyer Guides', description: 'Comparisons, free trial advice, and tips for selecting a reliable IPTV service.' },
  { slug: 'iptv-explained', name: 'IPTV Explained', description: 'Technical guides on encoders, 4K streaming, protocols, and how IPTV works.' },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Plans', href: '/product/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Apps', href: '/apps/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Search', href: '/search/' },
];

export const FOOTER_EXPLORE = [
  { label: 'Compare Plans', href: '/compare/' },
  { label: 'Standard Plan', href: '/standard/' },
  { label: 'Premium Plan', href: '/premium/' },
  { label: 'Watch Together', href: '/watch-iptv-together/' },
];

export const FOOTER_HELP = [
  { label: 'Live WhatsApp Support', href: '/chat/' },
  { label: 'IPTV Guide Assistant', href: '/ai/' },
  { label: 'Get Started', href: '/signup/' },
  { label: 'Refund Policy', href: '/refund-policy/' },
];

export const FOOTER_COMPANY = [
  { label: 'About Us', href: '/about-us/' },
  { label: 'Affiliate Program', href: '/affiliate/' },
  { label: 'All Guides & Blog', href: '/blog/' },
  { label: 'Search Library', href: '/search/' },
];
