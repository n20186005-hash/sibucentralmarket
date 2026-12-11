import { nearbyFacts } from './nearby-facts';
import places from './nearby-data.json';
import { absoluteUrl, type Locale } from './config';

export { places };

export type NearbyPlace = (typeof places)[number];

export const nearbyLabel: Record<Locale, string> = {
  ms: 'Tarikan sekitar Sibu',
  en: 'Sibu attractions nearby',
  zh: '诗巫周边景点',
};

export function nearbyPath(place: NearbyPlace): string {
  return `/nearby/${place.slug}/`;
}

export function nearbyMap(place: NearbyPlace): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.query)}`;
}

export function nearbyImage(place: NearbyPlace): string {
  return `/gallery/nearby/${place.slug}.jpg`;
}

export function nearbyPreviewImage(place: NearbyPlace): string | undefined {
  if (nearbyFacts[place.slug]?.archivalPhoto) return place.extraPhotos?.[0]?.path;
  return nearbyImage(place);
}

export function nearbySchema(place: NearbyPlace, locale: Locale) {
  const image = nearbyPreviewImage(place);
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: place.name[locale],
    description: place.experience[locale],
    url: absoluteUrl(locale, nearbyPath(place)),
    image: image ? absoluteUrl('ms', image) : undefined,
    hasMap: nearbyMap(place),
    address: {
      '@type': 'PostalAddress',
      streetAddress: nearbyFacts[place.slug]?.address,
      addressLocality: 'Sibu',
      addressRegion: 'Sarawak',
      addressCountry: 'MY',
    },
  };
}
