const path = require("node:path");

const repositoryName = process.env.GITHUB_REPOSITORY
  ?.toLowerCase()
  .replace(/[^a-z0-9-]/g, "-");

const appId = repositoryName || path.basename(__dirname);

module.exports = {
  cacheId: appId,

  // Sem precache: a regra é internet primeiro, cache só quando offline.
  swDest: "dist/sw.js",

  cleanupOutdatedCaches: true,
  clientsClaim: true,
  skipWaiting: true,

  runtimeCaching: [
    {
      // Arquivos do app e o MVP.css.
      urlPattern: ({ url }) =>
        url.href.startsWith(self.registration.scope) ||
        url.href === "https://jerryl4b.github.io/mvp/mvp.css",
      handler: "NetworkFirst",
      options: {
        cacheName: `${appId}-online`,
        networkTimeoutSeconds: 3,
        cacheableResponse: {
          statuses: [0, 200]
        },
        plugins: [
          {
            // Confere com o servidor em vez de reaproveitar o cache do navegador.
            requestWillFetch: async ({ request }) =>
              new Request(request, { cache: "no-cache" })
          }
        ]
      }
    }
  ]
};
