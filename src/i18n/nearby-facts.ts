import type { Locale } from './config';

type LocalizedName = Record<Locale, string>;
type VisitorContact = {
  name: LocalizedName;
  url: string;
  role?: 'maintenance' | 'parish' | 'visits' | 'regulator';
};

type VisitorFacts = {
  address?: string;
  archivalPhoto?: boolean;
  operator?: VisitorContact;
};

const council = {
  ms: 'Majlis Perbandaran Sibu',
  en: 'Sibu Municipal Council',
  zh: '诗巫市议会',
};
const councilParks: VisitorContact = {
  name: council,
  role: 'maintenance',
  url: 'https://smc.gov.my/web/attachment/show/?docid=Z1V1aWYzSElCem9aOVRpZDNaRXQ1QT09OjqsnMuhDgA6Ln3e8xNQ5sMc#page=1',
};
const masland = {
  ms: 'Gereja Methodist Masland',
  en: 'Masland Methodist Church',
  zh: '卫理公会福源堂',
};

export const nearbyFacts: Record<string, VisitorFacts | undefined> = {
  'al-qadim-mosque': {
    address: 'Jalan Tun Abang Haji Openg',
    operator: {
      name: { ms: 'Lembaga Amanah Khairat Al-Qadim', en: 'The Al-Qadim Charitable Trust', zh: '阿尔卡迪姆慈善信托' },
      role: 'maintenance',
      url: 'https://emasjid.sarawak.gov.my/emasjid/emasjid/lembaga_amanah/view/RE9VVWhzb0JuVmppK2dHb1EvTDhzZz09Ojq-Ee4pAzC_ALAHkhBdYOkX',
    },
  },
  'an-nur-mosque': {
    address: 'Jalan Masjid',
    operator: {
      name: { ms: 'Lembaga Amanah Kebajikan Islam Sibu', en: 'Sibu Islamic Welfare Trust Board', zh: '诗巫伊斯兰福利信托委员会' },
      url: 'https://masjidannur.org.my/',
    },
  },
  'bawang-assan-longhouses': {
    address: 'Bawang Assan',
    operator: {
      name: { ms: 'Program Inap Desa Bawang Assan', en: 'Bawang Assan Homestay Programme', zh: '巴旺阿山长屋民宿计划' },
      role: 'visits',
      url: 'https://mtcp.sarawak.gov.my/web/subpage/webpage_view/124',
    },
  },
  'bukit-aup-jubilee-park': { operator: { name: council, url: 'https://smc.gov.my/web/subpage/news_view/912' } },
  'bukit-lima-nature-reserve': {
    operator: {
      name: { ms: 'Perbadanan Perhutanan Sarawak', en: 'Sarawak Forestry Corporation', zh: '砂拉越林业机构' },
      url: 'https://sfc.sarawak.gov.my/web/subpage/webpage_view/71',
    },
  },
  'chiang-chuan-garden': {
    operator: {
      name: { ms: 'Persatuan Chiang Chuan', en: 'Chiang Chuan Association', zh: '诗巫漳泉公会' },
      url: 'https://smc.gov.my/web/subpage/news_view/1260',
    },
  },
  'durin-bridge': {
    operator: {
      name: { ms: 'Jabatan Kerja Raya Sarawak', en: 'Sarawak Public Works Department', zh: '砂拉越公共工程局' },
      role: 'maintenance',
      url: 'https://www.theborneopost.com/2025/03/21/jkr-raising-level-of-durin-bridge-approach-would-prevent-flooding-from-cutting-off-route-in-future/',
    },
  },
  'fu-ling-methodist-church': {
    operator: {
      name: { ms: 'Gereja Methodist Fu Ling', en: 'Fu Ling Methodist Church', zh: '卫理公会福临堂' },
      role: 'parish',
      url: 'https://church.cccowe.org/html/detail/detail_20467.html',
    },
  },
  'hin-hua-memorial-garden': { address: 'Jalan Teku Barat 1', archivalPhoto: true },
  'hoover-memorial-square': {
    address: 'Jalan Pulau',
    operator: { name: masland, url: 'https://www.methodistchurch.org.my/newsmaster.cfm?action=view&menuid=6&retrieveid=320' },
  },
  'jade-dragon-temple': { address: 'Jalan Sibu–Bintulu' },
  'ku-tien-memorial-garden': {
    address: 'Jalan Bukit Lima',
    operator: {
      name: { ms: 'Persatuan Kutien Sarawak', en: 'Sarawak Kutien Association', zh: '砂拉越古田公会' },
      url: 'https://smc.gov.my/web/subpage/news_view/871',
    },
  },
  'lau-king-howe-hospital-memorial-museum': {
    address: 'Jalan Lau King Howe',
    operator: {
      name: { ms: 'Jawatankuasa Muzium Memorial Hospital Lau King Howe', en: 'Lau King Howe Hospital Memorial Museum Committee', zh: '刘钦侯医院纪念馆委员会' },
      url: 'https://lkhhmm.org/the-committee/',
    },
  },
  'lins-swan-garden': { operator: councilParks },
  'masland-methodist-church': {
    address: '20 Jalan Pulau',
    operator: { name: masland, role: 'parish', url: 'https://www.maslandmethodistsibu.org/' },
  },
  'permai-lake-garden': { address: 'Jalan Permai', operator: { name: council, url: 'https://smc.gov.my/web/subpage/news_view/1095' } },
  'rejang-esplanade-sibu-waterfront': { operator: councilParks },
  'sacred-heart-cathedral': {
    operator: {
      name: { ms: 'Keuskupan Katolik Sibu', en: 'Roman Catholic Diocese of Sibu', zh: '天主教诗巫教区' },
      role: 'parish',
      url: 'https://gcatholic.org/churches/local/sibu0',
    },
  },
  'sibu-civic-centre-heritage-museum': {
    operator: {
      name: { ms: 'Jawatankuasa Dewan Suarah Sibu', en: 'Sibu Civic Centre Committee', zh: '诗巫民众会堂委员会' },
      url: 'https://www.theborneopost.com/2026/12/09/sibu-civic-centre-set-to-reopen-by-june-2028/',
    },
  },
  'sibu-express-boat-terminal': {
    address: 'Jalan Channel',
    operator: {
      name: { ms: 'Lembaga Sungai-Sungai Sarawak', en: 'Sarawak Rivers Board', zh: '砂拉越河流局' },
      role: 'regulator',
      url: 'https://mot.sarawak.gov.my/web/subpage/webpage_view/127',
    },
  },
  'sibu-gateway': { operator: councilParks },
  'sibu-heritage-centre': { address: 'Jalan Central', operator: { name: council, url: 'https://smc.gov.my/web/subpage/news_view/1169' } },
  'sibu-night-market': { address: 'Cross Road', operator: { name: council, url: 'https://smc.gov.my/web/subpage/webpage_view/167' } },
  'sri-maha-mariamman-temple': {
    address: 'Jalan Orchid',
    archivalPhoto: true,
    operator: {
      name: { ms: 'Persatuan Kuil Hindu Sibu', en: 'Sibu Hindu Temple Association', zh: '诗巫印度庙协会' },
      url: 'https://www.thestar.com.my/news/nation/2025/07/23/decades-of-faith-and-hard-work-transform-sibus-hindu-temple',
    },
  },
  'tua-pek-kong-temple': {
    address: 'Jalan Temple',
    operator: {
      name: { ms: 'Jawatankuasa Tokong Tua Pek Kong Eng Ann Teng', en: 'Eng Ann Teng Tua Pek Kong Temple Committee', zh: '永安亭大伯公庙委员会' },
      url: 'https://www.theborneopost.com/2026/07/22/decorative-gateway-tua-pek-kong-temple-expansion-to-boost-sibu-tourism-says-deputy-premier/',
    },
  },
  'tun-zaidi-stadium': {
    operator: {
      name: { ms: 'Perbadanan Sukan Sarawak', en: 'Sarawak Sports Corporation', zh: '砂拉越体育机构' },
      url: 'https://worldathletics.org/download/download?filename=1cdab3b1-37fe-45d8-9f43-7a5cbef7f880.pdf&urlslug=CERTIFICATES+-+Certified+Athletics+Facilities#page=17',
    },
  },
  'wong-nai-siong-memorial-garden': { operator: councilParks },
  'world-hii-convention-garden': { operator: councilParks },
};
