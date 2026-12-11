// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://complexitycontemplation.org",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // Old short links stay alive: QR codes printed for CCS26 point at /p1-/p4.
  redirects: {
    "/p1": "/ccs26/p1/",
    "/p2": "/ccs26/p2/",
    "/p3": "/ccs26/p3/",
    "/p4": "/ccs26/p4/",
    // Writing became the Blog.
    "/writing": "/blog/",
    "/blog/embodied-conversations-values-and-form": "/gatherings/embodied-conversations/",
    "/writing/[slug]": "/blog/[slug]",
    // Emails link the forum here, never hylo.com directly: hylo.com is on the
    // SURBL spam blocklist (-4.2 on mail-tester, 2026-12-11). Same URL as links.forum.
    "/forum": "https://www.hylo.com/groups/cscsc/join/FfOYDYCOfG",
  },
});
