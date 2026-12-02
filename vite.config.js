import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { PAGES, metaFor, renderMetaTags } from "./src/lib/meta.js";

// Writes the right <title>, description and og:image into index.html, then copies it
// to build/<route>.html for every known route. Crawlers (LinkedIn, Slack, X)
// don't run JavaScript, so this is what makes each case study's link preview correct.
const pageMeta = () => {
  let outDir;
  const homeTags = renderMetaTags(metaFor("/"));
  return {
    name: "page-meta",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      if (!html.includes("<!--page-meta-->")) throw new Error("index.html is missing <!--page-meta-->");
      return html.replace("<!--page-meta-->", homeTags);
    },
    writeBundle() {
      const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const page of PAGES) {
        if (page.path === "/") continue;
        // /work/foo -> work/foo.html, served at /work/foo (sirv locally, cleanUrls on Vercel)
        const file = path.join(outDir, `${page.path.slice(1)}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html.replace(homeTags, renderMetaTags(page)));
      }
    },
  };
};

export default defineConfig({
  plugins: [react(), pageMeta()],
  // Keep CRA's output folder so the existing Vercel project settings still work
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
  },
});
