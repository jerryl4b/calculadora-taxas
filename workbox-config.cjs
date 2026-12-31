const path = require("node:path");

const repositoryName = process.env.GITHUB_REPOSITORY
  ?.toLowerCase()
  .replace(/[^a-z0-9-]/g, "-");

const appId = repositoryName || path.basename(__dirname);

module.exports = {
  cacheId: appId,

  globDirectory: "dist",
  globPatterns: [
    "**/*.{html,js,css,svg,png,webp,jpg,jpeg,ico,json,webmanifest}"
  ],
  globIgnores: [
    "sw.js"
  ],

  swDest: "dist/sw.js",

  navigateFallback: "index.html",
  cleanupOutdatedCaches: true,
  clientsClaim: true,
  skipWaiting: true,

  runtimeCaching: [
    {
      urlPattern: /^https:\/\/jerryl4b\.github\.io\/mvp\/mvp\.css$/,
      handler: "StaleWhileRevalidate",
      options: {
        cacheName: `${appId}-mvp-css`,
        cacheableResponse: {
          statuses: [0, 200]
        },
        expiration: {
          maxEntries: 1
        }
      }
    }
  ]
};
