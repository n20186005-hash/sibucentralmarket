type VisitorRating = {
  score: number;
  count: number;
  platform: 'Google Maps' | 'Tripadvisor' | 'Pacer';
  via?: 'Top-Rated.Online' | 'Wanderlog';
  url: string;
  checked: string;
};

const checked = '2026-12-11';
const sibuDirectory = 'https://www.top-rated.online/countries/Malaysia/cities/Sibu/@tourist_attraction/top-rated';

function directoryRating(score: number, count: number): VisitorRating {
  return { score, count, platform: 'Google Maps', via: 'Top-Rated.Online', url: sibuDirectory, checked };
}

function wanderlogRating(score: number, count: number, path: string): VisitorRating {
  return { score, count, platform: 'Google Maps', via: 'Wanderlog', url: `https://wanderlog.com/place/details/${path}`, checked };
}

export const nearbyRatings: Record<string, VisitorRating | undefined> = {
  'bukit-aup-jubilee-park': wanderlogRating(4.0, 1011, '329887/taman-jubli-bukit-aup'),
  'bukit-lima-nature-reserve': directoryRating(4.2, 402),
  'jade-dragon-temple': {
    score: 4.5, count: 24, platform: 'Tripadvisor', checked,
    url: 'https://www.tripadvisor.com/Attraction_Review-g1055332-d4747458-Reviews-Jade_Dragon_Temple-Sibu_Sarawak.html',
  },
  'ku-tien-memorial-garden': directoryRating(4.3, 304),
  'lau-king-howe-hospital-memorial-museum': directoryRating(4.4, 234),
  'lins-swan-garden': wanderlogRating(4.3, 58, '329894/lins-swan-garden'),
  'permai-lake-garden': {
    score: 4.5, count: 36, platform: 'Pacer', checked,
    url: 'https://www.mypacer.com/parks/107773/lake-garden-sibu',
  },
  'rejang-esplanade-sibu-waterfront': directoryRating(4.0, 447),
  'sibu-gateway': directoryRating(4.2, 381),
  'sibu-heritage-centre': directoryRating(4.1, 721),
  'sibu-night-market': wanderlogRating(4.1, 3538, '329890'),
  'tua-pek-kong-temple': wanderlogRating(4.5, 281, '329888/sibu-en-an-teng-tua-pek-kong-temple'),
  'wong-nai-siong-memorial-garden': wanderlogRating(4.0, 131, '5939746/wong-nai-siong-memorial-park-%E4%B9%83%E8%A3%B3%E5%85%AC%E5%9B%AD'),
};
