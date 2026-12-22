/**
 * Staggered Google Search Console / sitemap-blog.xml rollout schedule.
 * Prevents submitting all 122 blog URLs at once on a brand-new domain
 * (mitigating Google's Scaled Content Abuse / sudden-spike signals).
 *
 * Bump ACTIVE_MAX_WAVE from 1 -> 2 -> 3 -> 4 only after prior wave
 * URLs are indexed and showing clean engagement in Search Console.
 */
export const ACTIVE_MAX_WAVE = 1;

export const WAVE_1_SLUGS = new Set<string>([
  // 17 mirrored reference blog posts (Section 0C core competitiveness)
  'best-iptv-app-firestick-google-tv-xiaomi-tv-otv',
  'best-iptv-apps-for-smart-tv-android-tv-and-firestick',
  'best-iptv-player-watch-world-cup-browser-otv-guide',
  'fix-iptv-login-errors-invalid-credentials',
  'how-iptv-delivery-works-after-you-place-an-order',
  'how-to-choose-the-best-iptv-subscription-plan',
  'how-to-fix-iptv-buffering-and-improve-streaming-quality',
  'iptv-epg-not-working-restore-tv-guide',
  'iptv-free-trial-vs-paid-subscription-what-to-check-first',
  'iptv-instant-activation-how-fast-iptv-orders-get-started',
  'iptv-playlist-not-loading-fix-any-device',
  'iptv-subscription-setup-checklist',
  'manage-iptv-account-after-instant-activation',
  'otv-gpt-ai-playlist-manager-faster-iptv-watching',
  'watch-iptv-device-no-app-store-no-iptv-apps',
  'why-payment-proof-helps-iptv-orders-get-activated-faster',
  'why-standard-iptv-best-budget-option-for-us-viewers',

  // 25 strongest original pillar posts across core consumer clusters
  'iptv-service',
  'best-iptv-guide',
  'best-iptv-service-2026',
  'iptv-service-provider',
  'best-iptv-provider',
  'best-iptv-usa',
  'iptv-4k-guide',
  'best-iptv-player',
  'what-is-an-iptv-service',
  'what-is-iptv-smarters-pro',
  'is-iptv-legal-in-us',
  'how-much-does-iptv-cost',
  'best-iptv-for-firestick-guide',
  'best-iptv-for-sports',
  'best-iptv-box',
  'iptv-vs-cable-tv-cost',
  'iptv-internet-speed-requirements',
  'iptv-m3u-playlist-setup',
  'iptv-xtream-codes-setup',
  'mag-box-iptv-setup-guide',
  'tivimate-vs-iptv-smarters-vs-kodi',
  'how-to-test-iptv-free-trial-20-minutes',
  'best-multi-device-iptv-provider',
  'iptv-ethernet-vs-wifi',
  'iptv-subscription-12-months',
]);
