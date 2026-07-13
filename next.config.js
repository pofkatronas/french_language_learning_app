const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development",
  runtimeCaching: [
    {
      // Generated speech never changes for a given phrase — cache it forever
      // so every phrase heard once keeps the high-quality voice offline.
      urlPattern: /\/api\/tts\?/,
      handler: "CacheFirst",
      options: {
        cacheName: "tts-audio",
        expiration: { maxEntries: 500, maxAgeSeconds: 365 * 24 * 60 * 60 },
        cacheableResponse: { statuses: [200] },
      },
    },
    {
      urlPattern: /^https?.*/,
      handler: "NetworkFirst",
      options: {
        cacheName: "offlineCache",
        expiration: { maxEntries: 200 },
      },
    },
  ],
});

module.exports = withPWA({
  reactStrictMode: true,
});
