// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// STATIC_EXPORT=1 (set by `npm run build:static` and the GitHub Actions workflow) turns the
// build into a fully static site: every page is rendered to an HTML file at build time and
// written to dist/client, which GitHub Pages serves as-is. No server runs after the build.
const staticExport = process.env["STATIC_EXPORT"] === "1";

export default defineConfig({
  // Set SITE_BASE (e.g. "/my-repo/") only when the site is served from a sub-folder.
  ...(staticExport ? { vite: { base: process.env["SITE_BASE"] ?? "/" } } : {}),
  ...(staticExport ? { nitro: false as const } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(staticExport
      ? {
          // /404 is rendered too, then copied to 404.html for unknown addresses.
          pages: [{ path: "/404" }],
          prerender: {
            enabled: true,
            crawlLinks: true,
            autoSubfolderIndex: true,
            failOnError: true,
            // Only pages are rendered; files such as resume.pdf are copied from /public as-is.
            filter: ({ path }: { path: string }) => !/\.[a-z0-9]+$/i.test(path),
          },
        }
      : {}),
  },
});
