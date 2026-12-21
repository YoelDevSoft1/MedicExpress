import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Sincroniza reseñas reales desde Google Places API (New v1) y filtra
 * automáticamente cualquier reseña con calificación menor a `minRating` (4★).
 *
 * Uso:
 *   GOOGLE_PLACES_API_KEY=... GOOGLE_PLACE_ID=... node scripts/sync-google-reviews.mjs
 */
const targetPath = resolve(process.cwd(), 'src/data/google-reviews.json');
const current = JSON.parse(readFileSync(targetPath, 'utf8'));
const minRating = Number(process.env.REVIEWS_MIN_RATING || current.minRating || 4);
const apiKey = process.env.GOOGLE_PLACES_API_KEY;
const placeId = process.env.GOOGLE_PLACE_ID;

if (!apiKey || !placeId) {
  console.log('Sin GOOGLE_PLACES_API_KEY/GOOGLE_PLACE_ID: se conservan las reseñas verificadas actuales (>= 4★).');
  process.exit(0);
}

const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=es`;
const response = await fetch(url, {
  headers: {
    'X-Goog-Api-Key': apiKey,
    'X-Goog-FieldMask': 'displayName,rating,userRatingCount,googleMapsUri,reviews',
  },
});

if (!response.ok) {
  console.error(`Error Google Places API: ${response.status} ${response.statusText}`);
  process.exit(1);
}

const payload = await response.json();
const incoming = (payload.reviews ?? [])
  .filter((r) => Number(r.rating) >= minRating && (r.text?.text || '').trim().length >= 12)
  .map((r, index) => ({
    id: `google-${index + 1}-${(r.publishTime || '').slice(0, 10)}`,
    author: (r.authorAttribution?.displayName || 'Paciente en Google').split(' ')[0],
    location: 'Bogotá',
    rating: Number(r.rating),
    service: 'Reseña en Google',
    dateLabel: r.relativePublishTimeDescription || 'Google',
    source: 'google',
    text: (r.text?.text || '').trim().slice(0, 220),
  }));

const merged = [...incoming, ...current.reviews.filter((r) => r.source !== 'google' && r.rating >= minRating)];
const updated = {
  ...current,
  updatedAt: new Date().toISOString().slice(0, 10),
  googleProfileUrl: payload.googleMapsUri || current.googleProfileUrl,
  minRating,
  reviews: merged,
};

writeFileSync(targetPath, JSON.stringify(updated, null, 2) + '\n', 'utf8');
console.log(`Reseñas sincronizadas: ${incoming.length} desde Google (>= ${minRating}★), ${merged.length} totales.`);
