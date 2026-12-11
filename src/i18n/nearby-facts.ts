type VisitorFacts = {
  address?: string;
  operator?: { name: string; url: string };
};

const council = { name: 'Majlis Perbandaran Sibu', url: 'https://smc.gov.my/' };

export const nearbyFacts: Record<string, VisitorFacts | undefined> = {
  'al-qadim-mosque': { address: 'Jalan Tun Abang Haji Openg' },
  'an-nur-mosque': { address: 'Jalan Masjid' },
  'bawang-assan-longhouses': { address: 'Bawang Assan, Sibu' },
  'bukit-aup-jubilee-park': { operator: council },
  'hoover-memorial-square': { address: 'Jalan Pulau' },
  'ku-tien-memorial-garden': {
    address: 'Jalan Bukit Lima',
    operator: {
      name: 'Sarawak Kutien Association',
      url: 'https://smc.gov.my/web/subpage/news_view/871',
    },
  },
  'masland-methodist-church': { address: 'Jalan Pulau' },
  'permai-lake-garden': { address: 'Jalan Permai', operator: council },
  'sibu-express-boat-terminal': { address: 'Jalan Channel' },
  'sibu-night-market': { address: 'Cross Road', operator: council },
};
