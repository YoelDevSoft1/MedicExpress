import { categoryPaths, services, siteConfig } from '../data/services';
import { MEDICEXPRESS_ZONES } from '../data/local-zones';
import { MEDICEXPRESS_PILOT_CITIES } from '../data/pilot-cities';
import { MX_ENGLISH_PAGES } from '../data/english-pages';

const categoryUrls = Object.values(categoryPaths);
const zoneUrls = MEDICEXPRESS_ZONES.map((zone) => `/bogota/${zone.slug}/`);
const pilotUrls = MEDICEXPRESS_PILOT_CITIES.map((city) => `/ciudades/${city.slug}/`);
const englishUrls = ['/en/', ...MX_ENGLISH_PAGES.map((page) => `/en/${page.slug}/`)];
const urls = Array.from(
  new Set([
    '/',
    ...categoryUrls,
    '/guias/coordinar-cuidado-domiciliario/',
    '/privacidad/',
    ...zoneUrls,
    ...pilotUrls,
    ...englishUrls,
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

