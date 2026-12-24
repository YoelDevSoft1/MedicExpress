import { categoryPaths, services, siteConfig } from '../data/services';
import { MEDICEXPRESS_ZONES } from '../data/local-zones';

const categoryUrls = Object.values(categoryPaths);
const zoneUrls = MEDICEXPRESS_ZONES.map((zone) => `/bogota/${zone.slug}/`);
const urls = Array.from(
  new Set([
    '/',
    ...categoryUrls,
    '/guias/coordinar-cuidado-domiciliario/',
    '/privacidad/',
    ...zoneUrls,
    ...services.map((service) => `/${service.slug}/`),
  ])
);

export async function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `  <url>
    <loc>${new URL(path, siteConfig.url).toString()}</loc>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}

