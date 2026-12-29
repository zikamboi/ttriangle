import { c as defineEventHandler, h as setHeader } from '../_/nitro.mjs';
import { s as services, i as insights } from '../_/site.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const sitemap_xml = defineEventHandler((event) => {
  setHeader(event, "Content-Type", "application/xml");
  const paths = [
    "/",
    "/about",
    "/services",
    "/oem",
    "/projects",
    "/projects/all",
    "/partners",
    "/insights",
    "/contact",
    "/privacy",
    ...services.map((service) => `/services/${service.slug}`),
    ...insights.map((insight) => `/insights/${insight.slug}`),
    "/oem/alcatraz",
    "/oem/dkme",
    "/oem/izomax",
    "/oem/modec",
    "/oem/ovolifts",
    "/oem/valvetight"
  ];
  const urls = [...new Set(paths)].map((path) => {
    const location = `https://ttriangleltd.com${path}`;
    return `  <url><loc>${location}</loc><changefreq>${path === "/" ? "weekly" : "monthly"}</changefreq><priority>${path === "/" ? "1.0" : "0.7"}</priority></url>`;
  }).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
});

export { sitemap_xml as default };
//# sourceMappingURL=sitemap.xml.mjs.map
