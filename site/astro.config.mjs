import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

// SITE_URL is the address the site is really served at, such as https://flaygolf.com.
// Set it only once that address works: the canonical link and link previews are built from it.
// Until then they are left out, so they never point at a domain that doesn't serve the site.
const { SITE_URL = "" } = loadEnv(process.env.NODE_ENV ?? "production", process.cwd(), "");
const site = SITE_URL.trim();
if (site && !/^https:\/\/[^/\s]+\/?$/.test(site)) {
  throw new Error(`SITE_URL must be just an https address such as https://flaygolf.com, but got "${site}".`);
}

export default defineConfig({
  ...(site ? { site } : {}),
  // public/_headers allows only stylesheet files, not inline <style>, so never inline CSS.
  build: { inlineStylesheets: "never" },
});
