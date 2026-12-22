import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iptvsubscription.store',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  redirects: {
    // 10 off-target B2B / broadcast encoder hardware redirects
    '/blog/best-4-channel-iptv-encoder/': '/blog/iptv-service/',
    '/blog/best-encoder-for-hotel-iptv/': '/blog/iptv-service/',
    '/blog/best-encoder-for-iptv/': '/blog/iptv-service/',
    '/blog/best-hdmi-to-iptv-encoder/': '/blog/iptv-4k-guide/',
    '/blog/best-rack-mount-encoder-for-iptv/': '/blog/iptv-service/',
    '/blog/what-is-the-best-video-encoder-for-iptv/': '/blog/iptv-4k-guide/',
    '/blog/which-iptv-encoder-is-best-for-hotels/': '/blog/iptv-service/',
    '/blog/iptv-encoder-under-800/': '/blog/iptv-service/',
    '/blog/iptv-business-solution/': '/blog/',
    '/blog/how-to-choose-iptv-reseller-panel-2026/': '/affiliate/',
    // 14 consolidated same-intent consumer redirects
    '/blog/best-iptv-player-for-windows/': '/blog/best-free-iptv-player-for-windows/',
    '/blog/best-windows-iptv-app/': '/blog/best-free-iptv-player-for-windows/',
    '/blog/american-iptv-providers/': '/blog/best-iptv-usa/',
    '/blog/best-us-iptv/': '/blog/best-iptv-usa/',
    '/blog/iptv-providers-usa/': '/blog/iptv-services-in-usa/',
    '/blog/iptv-service-providers-list/': '/blog/list-of-iptv-providers/',
    '/blog/best-iptv-providers-2026/': '/blog/best-iptv-service-2026/',
    '/blog/best-iptv-2026/': '/blog/best-iptv-service-2026/',
    '/blog/are-iptv-services-legal/': '/blog/is-iptv-legal-in-us/',
    '/blog/legal-iptv-services/': '/blog/is-iptv-legal-in-us/',
    '/blog/what-are-iptv-services/': '/blog/what-is-an-iptv-service/',
    '/blog/iptv-with-4k-streaming/': '/blog/iptv-4k-guide/',
    '/blog/best-iptv-app-for-firestick/': '/blog/best-iptv-for-firestick-guide/',
    '/blog/iptv-for-amazon-fire-tv/': '/blog/best-iptv-for-firestick-guide/',
  },
});
