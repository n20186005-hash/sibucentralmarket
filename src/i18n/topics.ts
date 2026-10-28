import type { Locale } from './config';

export type TopicBlock = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  callout?: string;
};

export type TopicContent = {
  meta: { title: string; description: string };
  kicker: string;
  h1: string;
  lead: string;
  updated: string;
  facts: { label: string; value: string }[];
  blocks: TopicBlock[];
  faqs: { q: string; a: string }[];
};

export type TopicId =
  | 'getting-here'
  | 'parking-guide'
  | 'best-time'
  | 'food-guide'
  | 'half-day'
  | 'rajang-river-walk';

export const TOPIC_IDS: TopicId[] = [
  'getting-here',
  'parking-guide',
  'best-time',
  'food-guide',
  'half-day',
  'rajang-river-walk',
];

export const TOPIC_SLUGS: Record<string, string> = {
  'getting-here': 'getting-here',
  'parking-guide': 'parking-guide',
  'best-time': 'best-time',
  'food-guide': 'food-guide',
  'half-day': 'half-day',
  'rajang-river-walk': 'rajang-river-walk',
};

export const TOPICS: Record<TopicId, Record<Locale, TopicContent>> = {
  /* ───────────────────────── getting-here ───────────────────────── */
  'getting-here': {
    ms: {
      meta: {
        title: 'Cara ke Pasar Sentral Sibu: Dari Lapangan Terbang & Jeti | Panduan',
        description:
          'Panduan perjalanan ke Pasar Sentral Sibu di Jalan Channel: dari Lapangan Terbang Sibu (SBW), terminal bot ekspres dan pusat bandar. Laluan, anggaran masa dan tambang.',
      },
      kicker: 'Pengangkutan · Jalan Channel',
      h1: 'Cara ke Pasar Sentral Sibu',
      lead: 'Pasar Sentral Sibu terletak di Jalan Channel, bertentangan dengan Terminal Penumpang Bot Ekspres Sibu. Halaman ini mengumpulkan pilihan perjalanan dari lapangan terbang, jeti dan pusat bandar supaya anda dapat merancang sebelum bertolak.',
      updated: 'Disemak 2026-10-19',
      facts: [
        { label: 'Alamat', value: 'Jalan Channel, 96000 Sibu' },
        { label: 'Peta', value: 'Pasar Sentral Sibu (Google Maps)' },
        { label: 'Dari lapangan terbang', value: 'Semak jarak & tambang' },
        { label: 'Dari jeti bot', value: 'Bersebelahan pasar' },
      ],
      blocks: [
        {
          heading: 'Dari Lapangan Terbang Sibu (SBW)',
          paragraphs: [
            'Lapangan Terbang Sibu terletak di luar bandar. Pilih teksi atau perkhidmatan e-hailing yang tersedia, dan tetapkan destinasi sebagai "Pasar Sentral Sibu, Jalan Channel".',
            'Sahkan tempat mengambil penumpang di lapangan terbang dan tanya jumlah tambang sebelum naik supaya lebih yakin dengan kos perjalanan.',
          ],
          bullets: [
            'Teksi bandar: tanya tambang atau meter sebelum menaiki.',
            'Grab / e-hailing: semak anggaran tambang dalam aplikasi.',
            'Tempoh perjalanan bergantung kepada trafik semasa; semak anggaran perjalanan semasa.',
          ],
        },
        {
          heading: 'Dari Terminal Bot Ekspres & Pusat Bandar',
          paragraphs: [
            'Pasaran berada bertentangan Terminal Penumpang Bot Ekspres Sibu. Jika anda tiba dengan bot ekspres, pasar hanya berjalan kaki dari terminal.',
            'Dari pusat bandar Sibu, anda boleh berjalan kaki menggunakan laluan pejalan kaki dan lintasan yang selamat, atau menaiki teksi / Grab untuk jarak yang lebih jauh.',
          ],
          callout:
            'Semak jadual bot ekspres secara berasingan; lokasi terminal tidak menjamin sesuatu laluan beroperasi pada hari lawatan anda.',
        },
        {
          heading: 'Memandu Sendiri & Navigasi',
          paragraphs: [
            'Gunakan pin "Pasar Sentral Sibu" pada aplikasi peta. Cari parkir sah berhampiran — Kompleks Parkir Bertingkat Lembangan ialah pilihan yang bersebelahan.',
            'Jangan berhenti di laluan pemunggahan atau menghalang pintu masuk pasar.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Berapa jauh dari lapangan terbang ke pasar?',
          a: 'Jarak berbeza mengikut laluan dan trafik semasa. Gunakan aplikasi peta dengan destinasi "Pasar Sentral Sibu, Jalan Channel" untuk anggaran jarak dan masa yang terkini.',
        },
        {
          q: 'Ada pengangkutan awam terus ke pasar?',
          a: 'Terdapat teksi dan e-hailing. Bagi bas tempatan, semak laluan dan jadual dengan pihak berkuasa pengangkutan tempatan; panduan ini tidak mengesahkan jadual bas tertentu.',
        },
        {
          q: 'Bolehkah membawa beg besar atau beg galas?',
          a: 'Boleh, tetapi pasar adalah ruang awam yang sibuk. Pastikan barang anda tidak menghalang laluan pejalan kaki atau gerai.',
        },
      ],
    },
    en: {
      meta: {
        title: 'How to Get to Sibu Central Market: From the Airport, Boat & Town',
        description:
          'Travel guide to Sibu Central Market on Jalan Channel: from Sibu Airport (SBW), the express boat terminal and town centre. Routes, estimated time and fares.',
      },
      kicker: 'Getting Here · Jalan Channel',
      h1: 'How to Get to Sibu Central Market',
      lead: 'Sibu Central Market sits on Jalan Channel, opposite the Sibu Express Boat Passenger Terminal. This page gathers travel options from the airport, the boat terminal and the town centre so you can plan before you set out.',
      updated: 'Checked 2026-10-19',
      facts: [
        { label: 'Address', value: 'Jalan Channel, 96000 Sibu' },
        { label: 'Map pin', value: 'Sibu Central Market (Google Maps)' },
        { label: 'From the airport', value: 'Check distance & fare' },
        { label: 'From the boat wharf', value: 'Next to the market' },
      ],
      blocks: [
        {
          heading: 'From Sibu Airport (SBW)',
          paragraphs: [
            'Sibu Airport is outside town. Choose an available taxi or e-hailing service and set the destination to "Sibu Central Market, Jalan Channel".',
            'Confirm the pickup point at the airport and ask the fare before boarding so you have a clear idea of the trip cost.',
          ],
          bullets: [
            'Town taxi: ask the fare or meter before getting in.',
            'Grab / e-hailing: check the estimated fare in the app.',
            'Travel time depends on current traffic; check a live estimate.',
          ],
        },
        {
          heading: 'From the Express Boat Terminal & Town Centre',
          paragraphs: [
            'The market is opposite the Sibu Express Boat Passenger Terminal. If you arrive by express boat, the market is a short walk from the terminal.',
            'From Sibu town centre, you can walk using safe pedestrian routes and crossings, or take a taxi / Grab for longer distances.',
          ],
          callout:
            'Check express boat schedules separately; the terminal’s location does not establish that a particular route operates on your visit day.',
        },
        {
          heading: 'Driving Yourself & Navigation',
          paragraphs: [
            'Use the "Sibu Central Market" map pin. Look for legal parking nearby — the Lembangan multi-storey car park is the adjacent option.',
            'Keep loading areas and market entrances clear.',
          ],
        },
      ],
      faqs: [
        {
          q: 'How far is the airport from the market?',
          a: 'The distance varies by route and current traffic. Use a map app with the destination "Sibu Central Market, Jalan Channel" for a live distance and time estimate.',
        },
        {
          q: 'Is there public transport straight to the market?',
          a: 'Taxis and e-hailing are available. For local buses, check routes and schedules with the local transport authority; this guide does not confirm any particular bus schedule.',
        },
        {
          q: 'Can I bring a large bag or backpack?',
          a: 'Yes, but the market is a busy public space. Keep your belongings from blocking pedestrian walkways or stalls.',
        },
      ],
    },
    zh: {
      meta: {
        title: '诗巫中央市场交通指南｜机场、码头与市区怎么去',
        description:
          '诗巫中央市场（Jalan Channel）交通攻略：从诗巫机场 SBW、快艇客运码头到市区，路线、时间与车资一览，出发前先做规划。',
      },
      kicker: '交通方式 · Jalan Channel',
      h1: '诗巫中央市场交通指南',
      lead: '诗巫中央市场位于 Jalan Channel，正对诗巫快艇客运码头。本页汇总从机场、码头与市区前往市场的各种方式，方便你出发前先规划行程。',
      updated: '核对于 2026-10-19',
      facts: [
        { label: '地址', value: 'Jalan Channel, 96000 诗巫' },
        { label: '地图定位', value: 'Sibu Central Market（Google 地图）' },
        { label: '从机场出发', value: '查询距离与车资' },
        { label: '从码头出发', value: '与市场相邻' },
      ],
      blocks: [
        {
          heading: '从诗巫机场（SBW）出发',
          paragraphs: [
            '诗巫机场位于市区外。可选择当时可用的出租车或网约车，目的地设为「诗巫中央市场，Jalan Channel」。',
            '上车前确认机场上车点，并先询问车资，对行程花费更有把握。',
          ],
          bullets: [
            '市区德士：上车前询问车资或确认跳表。',
            'Grab / 网约车：在应用内查看预估车资。',
            '路程时间取决于实时路况，请查询实时估计。',
          ],
        },
        {
          heading: '从快艇客运码头与市中心',
          paragraphs: [
            '市场位于诗巫快艇客运码头对面。若乘快艇抵达，市场距码头仅几步之遥。',
            '从诗巫市中心可走安全的人行步道与过街位置步行前往，距离较远时也可搭乘德士或 Grab。',
          ],
          callout:
            '船班请另行向运营方查询；码头位置并不代表某条航线在到访当日有营运。',
        },
        {
          heading: '自驾与导航',
          paragraphs: [
            '使用地图应用的「诗巫中央市场」定位点。寻找合法停车位——市场旁的 Lembangan 多层停车场是就近选择。',
            '不要占用装卸通道或堵塞市场入口。',
          ],
        },
      ],
      faqs: [
        {
          q: '机场到市场有多远？',
          a: '距离随路线与实时路况而变。请用地图应用以「诗巫中央市场，Jalan Channel」为目的地，获取实时距离与时间估计。',
        },
        {
          q: '有直达市场的公共交通吗？',
          a: '出租车与网约车均可使用。市区巴士请向当地交通主管单位查询路线与班次；本指南不确认任何特定巴士班次。',
        },
        {
          q: '可以带大背包或行李吗？',
          a: '可以，但市场是拥挤的公共空间，请避免行李阻挡人行通道或摊位。',
        },
      ],
    },
  },

  /* ───────────────────────── parking ───────────────────────── */
  'parking-guide': {
    ms: {
      meta: {
        title: 'Parkir Berhampiran Pasar Sentral Sibu: Peta & Kadar | Panduan',
        description:
          'Maklumat parkir berhampiran Pasar Sentral Sibu: Kompleks Parkir Bertingkat Lembangan, anggaran kadar, kapasiti dan petua. Semak papan kadar di lokasi.',
      },
      kicker: 'Parkir · Lembangan',
      h1: 'Parkir Berhampiran Pasar Sentral Sibu',
      lead: 'Majlis Perbandaran Sibu (SMC) mengenal pasti Kompleks Parkir Bertingkat Lembangan yang terletak bersebelahan pasar. Halaman ini mengumpulkan apa yang diketahui supaya anda boleh merancang parkir sebelum datang.',
      updated: 'Disemak 2026-10-19',
      facts: [
        { label: 'Parkir utama', value: 'Lembangan Multi-storey' },
        { label: 'Kedudukan', value: 'Bersebelahan pasar' },
        { label: 'Kadar', value: 'Semak papan kadar' },
        { label: 'Kapasiti', value: 'Ikut kekosongan semasa' },
      ],
      blocks: [
        {
          heading: 'Kompleks Parkir Bertingkat Lembangan',
          paragraphs: [
            'SMC menyenaraikan kompleks parkir bertingkat ini sebagai parkir bersebelahan Pasar Sentral Sibu.',
            'Kadar, waktu akses dan kekosongan semasa perlu disemak pada papan tanda di lokasi. Jangan gunakan kadar lama atau anggap waktu pejabat UTC sama dengan waktu parkir.',
          ],
          callout:
            'Ikut pintu masuk parkir yang ditandakan. Ketika hujung minggu atau cuti, kekosongan mungkin terhad — tiba lebih awal jika boleh.',
        },
        {
          heading: 'Petua Meletak Kereta',
          paragraphs: [
            'Ambil gambar aras dan nombor ruang parkir supaya mudah kembali.',
            'Simpan resit atau bukti bayaran jika diperlukan.',
          ],
          bullets: [
            'Elakkan meletak kereta di laluan pemunggahan.',
            'Semak sama ada bayaran tanpa tunai diterima di lokasi.',
            'Jalan kaki ke pasar melalui laluan pejalan kaki yang selamat.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Di manakah tempat parkir paling dekat?',
          a: 'SMC mengenal pasti Kompleks Parkir Bertingkat Lembangan yang bersebelahan pasar. Semak kadar, waktu akses dan kekosongan pada papan di lokasi.',
        },
        {
          q: 'Berapakah kadar parkir?',
          a: 'Kadar semasa tertulis pada papan kadar di lokasi. Panduan ini tidak menyenaraikan nombor harga tetap kerana kadar boleh berubah; sahkan di lokasi.',
        },
        {
          q: 'Bolehkah parkir pada hari cuti?',
          a: 'Ketersediaan bergantung kepada kekosongan semasa. Pada hujung minggu dan cuti, ruang mungkin terhad — rancang untuk tiba lebih awal.',
        },
      ],
    },
    en: {
      meta: {
        title: 'Parking Near Sibu Central Market: Map & Rates Guide',
        description:
          'Parking near Sibu Central Market: the Lembangan multi-storey car park, estimated rates, capacity and tips. Check the posted tariff on site.',
      },
      kicker: 'Parking · Lembangan',
      h1: 'Parking Near Sibu Central Market',
      lead: 'Sibu Municipal Council (SMC) identifies the Lembangan multi-storey car park beside the market. This page gathers what is known so you can plan parking before you arrive.',
      updated: 'Checked 2026-10-19',
      facts: [
        { label: 'Main car park', value: 'Lembangan Multi-storey' },
        { label: 'Location', value: 'Beside the market' },
        { label: 'Rate', value: 'Check posted tariff' },
        { label: 'Capacity', value: 'Subject to availability' },
      ],
      blocks: [
        {
          heading: 'Lembangan Multi-storey Car Park',
          paragraphs: [
            'SMC lists this multi-storey car park as the one beside Sibu Central Market.',
            'Tariffs, access hours and current availability should be checked on the signs at the site. Do not rely on old prices or assume UTC office hours are the same as parking access.',
          ],
          callout:
            'Follow the marked car-park entrance. On weekends or public holidays, availability may be limited — arrive earlier if you can.',
        },
        {
          heading: 'Parking Tips',
          paragraphs: [
            'Take a photo of the level and bay number so you can find your way back.',
            'Keep the receipt or proof of payment if needed.',
          ],
          bullets: [
            'Avoid blocking loading areas.',
            'Check whether cashless payment is accepted on site.',
            'Walk to the market via safe pedestrian routes.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Where is the closest car park?',
          a: 'SMC identifies the Lembangan multi-storey car park beside the market. Check tariffs, access hours and availability on the signs at the site.',
        },
        {
          q: 'How much is the parking rate?',
          a: 'The current rate is posted on the signs at the site. This guide does not list a fixed price because rates can change; confirm on site.',
        },
        {
          q: 'Can I park on a public holiday?',
          a: 'Availability depends on current spaces. On weekends and public holidays, spaces may be limited — plan to arrive earlier.',
        },
      ],
    },
    zh: {
      meta: {
        title: '诗巫中央市场周边停车｜停车场与收费指南',
        description:
          '诗巫中央市场周边停车信息：Lembangan 多层停车场、预估收费、车位与提示。请到现场查看收费牌。',
      },
      kicker: '停车 · Lembangan',
      h1: '诗巫中央市场周边停车指南',
      lead: '诗巫市议会（SMC）资料列出与市场相邻的 Lembangan 多层停车场。本页汇总已知信息，方便你到访前先规划停车。',
      updated: '核对于 2026-10-19',
      facts: [
        { label: '主要停车场', value: 'Lembangan 多层停车场' },
        { label: '位置', value: '市场旁' },
        { label: '收费', value: '查看现场收费牌' },
        { label: '车位', value: '以实时空位为准' },
      ],
      blocks: [
        {
          heading: 'Lembangan 多层停车场',
          paragraphs: [
            '市议会资料将这座多层停车场列为诗巫中央市场旁的停车场。',
            '收费、进出时间与实时空位请以现场指示牌为准。不要沿用旧价目，也不要把办公时间当作停车场开放时间。',
          ],
          callout:
            '按指示寻找停车场入口。周末或公共假日车位可能紧张——若可以，请提早到达。',
        },
        {
          heading: '停车提示',
          paragraphs: [
            '拍下楼层与车位编号，方便找回车辆。',
            '保留收据或付款凭证以备需要。',
          ],
          bullets: [
            '勿占用装卸通道。',
            '到现场确认是否接受电子支付。',
            '经安全的人行通道步行前往市场。',
          ],
        },
      ],
      faqs: [
        {
          q: '最近的停车场在哪里？',
          a: '市议会资料列出与市场相邻的 Lembangan 多层停车场。收费、进出时间与空位请查看现场指示牌。',
        },
        {
          q: '停车费多少？',
          a: '当前收费写在现场收费牌上。本指南不列固定价格，因为收费可能变动；请到现场确认。',
        },
        {
          q: '公共假日能停车吗？',
          a: '车位取决于实时空位。周末与公共假日车位可能紧张——请提早到达。',
        },
      ],
    },
  },

  /* ───────────────────────── best-time ───────────────────────── */
  'best-time': {
    ms: {
     meta: {
        title: 'Masa Terbaik ke Pasar Sentral Sibu: Waktu & Tips Lawatan',
        description:
          'Bila hendak melawat Pasar Sentral Sibu? Perbezaan sumber waktu, petua pagi vs tengah hari, dan semakan gerai. Pasar awam, bukan panduan rasmi.',
      },
      kicker: 'Masa Terbaik · Jalan Channel',
      h1: 'Masa Terbaik ke Pasar Sentral Sibu',
      lead: 'Waktu pasar tidak semestinya waktu setiap gerai. Halaman ini membantu anda memilih masa mengikut tujuan lawatan, dengan mengingatkan perbezaan antara sumber waktu yang berbeza.',
      updated: 'Disemak 2026-10-19',
      facts: [
        { label: 'Google Maps', value: '06:00–18:00' },
        { label: 'Sarawak Tourism', value: '06:00–23:00' },
        { label: 'Cadangan', value: 'Waktu pagi' },
        { label: 'Cadangan lawatan', value: '1–2 jam' },
      ],
      blocks: [
        {
          heading: 'Perbezaan Sumber Waktu',
          paragraphs: [
            'Google Maps menyenaraikan 06:00–18:00 setiap hari; Sarawak Tourism Board menyenaraikan 06:00–23:00. Kedua-duanya disemak pada 19 Oktober 2026.',
            'Waktu gerai berbeza dan sumber ini tidak mengesahkan semua gerai beroperasi sehingga malam. Sebelum lawatan lewat, hubungi gerai pilihan atau nombor pada peta: +60 84-313 449.',
          ],
          callout:
            'Halaman ini adalah panduan pelawat bebas, bukan operasi pasar, Majlis Perbandaran Sibu atau Sarawak Tourism Board.',
        },
        {
          heading: 'Pagi vs Tengah Hari',
          paragraphs: [
            'Pagi: hasil segar lebih lengkap dan suasana pasar lebih sibuk. Sesuai untuk melihat barangan dan sarapan di gerai makanan.',
            'Tengah hari: kurang sesak di bahagian tertentu, tetapi sesetengah gerai mungkin sudah tutup. Sesuai untuk membeli-belah santai.',
          ],
          bullets: [
            'Hasil segar: pertimbangkan lawatan awal.',
            'Makan: tanya waktu sajian terakhir sebelum pergi.',
            'Sahkan gerai pilihan jika itu tujuan utama lawatan.',
          ],
        },
        {
          heading: 'Iklim & Cuaca',
          paragraphs: [
            'Sibu beriklim tropika lembap. Bawa air minuman dan payung, dan semak ramalan cuaca pada hari lawatan serta keadaan laluan selepas hujan.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Pukul berapa pasar buka?',
          a: 'Sumber berbeza: Google Maps menyenaraikan 06:00–18:00, manakala Sarawak Tourism Board menyenaraikan 06:00–23:00 (kedua-duanya disemak 19 Oktober 2026). Waktu gerai berbeza; hubungi nombor pada peta sebelum lawatan lewat.',
        },
        {
          q: 'Hari apa paling sesuai?',
          a: 'Hari biasa dan hujung minggu mempunyai stok dan waktu gerai yang berbeza. Pada cuti umum, hubungi gerai atau pihak pasar sebelum perjalanan khas.',
        },
        {
          q: 'Bolehkah lawat pada waktu malam?',
          a: 'Waktu umum berbeza antara sumber. Jangan anggap setiap gerai buka lewat; hubungi gerai pilihan atau nombor peta +60 84-313 449 terlebih dahulu.',
        },
      ],
    },
    en: {
      meta: {
        title: 'Best Time to Visit Sibu Central Market: Hours & Visit Tips',
        description:
          'When to visit Sibu Central Market? Differences between hour sources, morning vs midday tips, and stall checks. A public market, not an official guide.',
      },
      kicker: 'Best Time · Jalan Channel',
      h1: 'Best Time to Visit Sibu Central Market',
      lead: 'Market hours are not necessarily individual stall hours. This page helps you choose a time for your purpose, while noting the difference between conflicting hour sources.',
      updated: 'Checked 2026-10-19',
      facts: [
        { label: 'Google Maps', value: '06:00–18:00' },
        { label: 'Sarawak Tourism', value: '06:00–23:00' },
        { label: 'Suggested', value: 'Morning' },
        { label: 'Suggested visit', value: '1–2 hours' },
      ],
      blocks: [
        {
          heading: 'Conflicting Hour Sources',
          paragraphs: [
            'Google Maps lists 06:00–18:00 daily; Sarawak Tourism Board lists 06:00–23:00. Both were checked on 19 October 2026.',
            'Individual stalls have different hours, and neither listing confirms that every stall trades late. Before an evening visit, contact your chosen stall or the number shown on Maps: +60 84-313 449.',
          ],
          callout:
            'This is an independent visitor guide, not operated by the market, Sibu Municipal Council or Sarawak Tourism Board.',
        },
        {
          heading: 'Morning vs Midday',
          paragraphs: [
            'Morning: fresh produce is fuller and the market is livelier. Good for browsing goods and a breakfast at a food stall.',
            'Midday: some sections are less crowded, but some stalls may have closed. Good for a relaxed shop.',
          ],
          bullets: [
            'Fresh produce: consider visiting early.',
            'Food: ask about the last serving time before going.',
            'Confirm your preferred stall if it is your main reason to visit.',
          ],
        },
        {
          heading: 'Climate & Weather',
          paragraphs: [
            'Sibu has a humid tropical climate. Carry drinking water and an umbrella, and check the forecast for your visit and walking conditions after rain.',
          ],
        },
      ],
      faqs: [
        {
          q: 'What time does the market open?',
          a: 'Sources differ: Google Maps lists 06:00–18:00, while Sarawak Tourism Board lists 06:00–23:00 (both checked 19 October 2026). Stall hours vary; contact the number on Maps before a late visit.',
        },
        {
          q: 'Which day is best?',
          a: 'Weekdays and weekends have different stall hours and stock. On public holidays, contact the stall or market before making a special trip.',
        },
        {
          q: 'Can I visit in the evening?',
          a: 'General hours differ between sources. Do not assume every stall opens late; contact your chosen stall or the Maps number +60 84-313 449 first.',
        },
      ],
    },
    zh: {
      meta: {
        title: '诗巫中央市场最佳游览时间｜营业时间与探访提示',
        description:
          '诗巫中央市场什么时候去最好？不同营业时间来源的差异、早市与午市提示与摊位确认。公共市场，非官方指南。',
      },
      kicker: '最佳时间 · Jalan Channel',
      h1: '诗巫中央市场最佳游览时间',
      lead: '市场整体时间不等于每个摊位的时间。本页帮你按目的选择时段，并提醒你不同时间来源之间的差异。',
      updated: '核对于 2026-10-19',
      facts: [
        { label: 'Google 地图', value: '06:00–18:00' },
        { label: '砂拉越旅游局', value: '06:00–23:00' },
        { label: '建议', value: '上午' },
        { label: '建议停留', value: '1–2 小时' },
      ],
      blocks: [
        {
          heading: '营业时间来源的差异',
          paragraphs: [
            'Google 地图列为每日 06:00–18:00；砂拉越旅游局则列为 06:00–23:00。两者均于 2026 年 10 月 19 日核对。',
            '各摊位营业时间不同，两种资料都不能保证每个摊位营业到晚上。计划晚间到访时，请先联系目标摊位，或拨打地图所列电话 +60 84-313 449。',
          ],
          callout:
            '本页为独立访客指南，并非市场、诗巫市议会或砂拉越旅游局运营。',
        },
        {
          heading: '早市 vs 午市',
          paragraphs: [
            '上午：生鲜更齐全、市场更热闹，适合看货并在熟食摊位吃早餐。',
            '中午：部分区域较不拥挤，但有些摊位可能已收摊，适合轻松购物。',
          ],
          bullets: [
            '生鲜：可考虑早些到访。',
            '用餐：出发前询问最后点餐时间。',
            '若某摊位是主要目的，请提前确认。',
          ],
        },
        {
          heading: '气候与天气',
          paragraphs: [
            '诗巫属湿热热带气候。携带饮水与雨伞，并查看到访当天预报及雨后步行路况。',
          ],
        },
      ],
      faqs: [
        {
          q: '市场几点开门？',
          a: '来源不一：Google 地图列为 06:00–18:00，砂拉越旅游局列为 06:00–23:00（均于 2026 年 10 月 19 日核对）。各摊位时间不同；晚间到访前请拨打地图电话号码。',
        },
        {
          q: '哪一天最适合？',
          a: '平日与周末的摊位时间与库存都不同。公共假日请先联系摊位或市场再做专门出行。',
        },
        {
          q: '可以晚上去吗？',
          a: '整体时间在来源间不一致。不要假定每个摊位都营业到晚，请先联系目标摊位或地图电话 +60 84-313 449。',
        },
      ],
    },
  },

  /* ───────────────────────── food ───────────────────────── */
  'food-guide': {
    ms: {
      meta: {
        title: 'Panduan Makanan Pasar Sentral Sibu: Kampua, Kompia & Kuih',
        description:
          'Makanan di Pasar Sentral Sibu: mi kampua, kompia (roti bercengkam), laksa Sarawak dan kuih tempatan. Petua pesan, harga dan status halal.',
      },
      kicker: 'Makanan · Jalan Channel',
      h1: 'Panduan Makanan Pasar Sentral Sibu',
      lead: 'Lantai bawah Pasar Sentral Sibu menempatkan gerai makanan tempatan. Halaman ini mengumpulkan contoh makanan yang disebut oleh Sarawak Tourism Board dan petua memesan, tanpa menamakan gerai tertentu.',
      updated: 'Disemak 2026-10-19',
      facts: [
        { label: 'Lokasi', value: 'Lantai bawah pasar' },
        { label: 'Contoh', value: 'Kampua, Kompia, Laksa' },
        { label: 'Julat harga', value: 'Ekonomi / berpatutan' },
        { label: 'Halal', value: 'Sahkan dengan gerai' },
      ],
      blocks: [
        {
          heading: 'Mi Kampua & Makanan Foochow',
          paragraphs: [
            'Kampua mee ialah mi kering digoreng bawang yang dibawa oleh pendatang Foochow. Selalunya dihidang dengan kompia (roti bercengkam bakar).',
            'Lihat menu semasa di gerai dan tanya ramuan serta keperluan diet anda.',
          ],
          bullets: [
            'Kampua: mi kering, ringkas.',
            'Kompia: roti bercengkam, selalunya dengan inti daging.',
            'Laksa Sarawak: berbeza dari laksa Pulau Pinang atau Singapura.',
          ],
        },
        {
          heading: 'Kuih & Minuman',
          paragraphs: [
            'Gerai kuih tempatan menawarkan pelbagai kuih kukus dan tradisional. Minuman termasuk kopi tempatan dan jus buah tropika segar.',
          ],
          callout:
            'Gerai dan menu berubah. Semak harga, ramuan dan status halal dengan setiap penjual; penyenaraian pasar tidak mengesahkan semua makanan.',
        },
        {
          heading: 'Petua Memesan & Harga',
          paragraphs: [
            'Bawa pilihan wang kecil sebagai persediaan.',
            'Tanya cara bayaran sebelum memesan — jangan anggap setiap gerai menerima kad atau e-wallet.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Apa makanan wajib cuba?',
          a: 'Antara contoh yang disebut oleh Sarawak Tourism Board ialah mi kampua, kompia dan laksa Sarawak. Pilihan bergantung pada gerai yang dibuka pada hari lawatan anda.',
        },
        {
          q: 'Berapakah harga satu hidangan?',
          a: 'Kebanyakan gerai makanan berada dalam julat ekonomi / berpatutan, tetapi harga berbeza. Sahkan harga dipamerkan sebelum memesan.',
        },
        {
          q: 'Adakah semua makanan halal?',
          a: 'Semak status halal, ramuan dan penyediaan dengan gerai pilihan; penyenaraian pasar tidak mengesahkan setiap hidangan.',
        },
      ],
    },
    en: {
      meta: {
        title: 'Sibu Central Market Food Guide: Kampua, Kompia & Local Kuih',
        description:
          'Food at Sibu Central Market: kampua noodles, kompia (clamped bread), Sarawak laksa and local kuih. Ordering tips, prices and halal status.',
      },
      kicker: 'Food · Jalan Channel',
      h1: 'Sibu Central Market Food Guide',
      lead: 'The ground floor of Sibu Central Market hosts local food stalls. This page gathers food examples mentioned by Sarawak Tourism Board and ordering tips, without naming specific stalls.',
      updated: 'Checked 2026-10-19',
      facts: [
        { label: 'Location', value: 'Market ground floor' },
        { label: 'Examples', value: 'Kampua, Kompia, Laksa' },
        { label: 'Price range', value: 'Budget / modest' },
        { label: 'Halal', value: 'Confirm with stall' },
      ],
      blocks: [
        {
          heading: 'Kampua Noodles & Foochow Food',
          paragraphs: [
            'Kampua mee is a dry noodle tossed with fried shallots, brought by Foochow migrants. It is often served with kompia (clamped, baked bread).',
            'Read the current menu at the stall and ask about ingredients and dietary needs.',
          ],
          bullets: [
            'Kampua: a simple dry tossed noodle.',
            'Kompia: clamped bread, often with a meat filling.',
            'Sarawak laksa: distinct from Penang or Singapore laksa.',
          ],
        },
        {
          heading: 'Kuih & Drinks',
          paragraphs: [
            'Local kuih stalls offer various steamed and traditional cakes. Drinks include local coffee and fresh tropical fruit juice.',
          ],
          callout:
            'Stalls and menus change. Confirm prices, ingredients and halal status with each vendor; a market listing does not certify every dish.',
        },
        {
          heading: 'Ordering & Price Tips',
          paragraphs: [
            'Carry small cash as a payment option.',
            'Ask the payment method before ordering — do not assume every stall takes cards or e-wallets.',
          ],
        },
      ],
      faqs: [
        {
          q: 'What food should I try?',
          a: 'Examples mentioned by Sarawak Tourism Board include kampua noodles, kompia and Sarawak laksa. Availability depends on the stalls open on your visit day.',
        },
        {
          q: 'How much is one meal?',
          a: 'Most food stalls are in a budget / modest range, but prices vary. Confirm the displayed price before ordering.',
        },
        {
          q: 'Is all the food halal?',
          a: 'Check halal status, ingredients and preparation with your chosen vendor; a market listing does not certify every dish.',
        },
      ],
    },
    zh: {
      meta: {
        title: '诗巫中央市场必吃美食｜干盘面、光饼与在地糕点',
        description:
          '诗巫中央市场美食：干盘面、光饼（Kompia）、砂拉越叻沙与在地糕点。点餐提示、价格与清真状态。',
      },
      kicker: '美食 · Jalan Channel',
      h1: '诗巫中央市场必吃美食指南',
      lead: '诗巫中央市场楼下设有在地熟食摊位。本页汇总砂拉越旅游局提及的Food例子与点餐提示，不点名具体摊位。',
      updated: '核对于 2026-10-19',
      facts: [
        { label: '位置', value: '市场楼下' },
        { label: '例子', value: '干盘面、光饼、叻沙' },
        { label: '价格区间', value: '平价 / 实惠' },
        { label: '清真', value: '向摊位确认' },
      ],
      blocks: [
        {
          heading: '干盘面与福州美食',
          paragraphs: [
            '干盘面（Kampua mee）是用葱油拌的干面，由福州移民带来，常与光饼（Kompia，烤饼）搭配。',
            '查看摊位当天菜单，并向摊主确认配料与饮食需求。',
          ],
          bullets: [
            '干盘面：简单干拌面。',
            '光饼：夹馅烤饼，常见肉馅。',
            '砂拉越叻沙：与槟城或新加坡叻沙不同。',
          ],
        },
        {
          heading: '糕点与饮品',
          paragraphs: [
            '在地糕点摊位供应各类蒸糕与传统糕点。饮品包括在地咖啡与热带鲜榨果汁。',
          ],
          callout:
            '摊位与菜单可能变动。请逐家确认价格、配料与清真状态；市场整体条目不认证每道菜。',
        },
        {
          heading: '点餐与价格提示',
          paragraphs: [
            '准备零钱作为支付备选。',
            '下单前询问支付方式——不要假定每个摊位都收银行卡或电子钱包。',
          ],
        },
      ],
      faqs: [
        {
          q: '有哪些必吃？',
          a: '砂拉越旅游局提及的例子包括干盘面、光饼与砂拉越叻沙。实际供应取决于当天营业摊位。',
        },
        {
          q: '一餐多少钱？',
          a: '多数熟食摊位属平价 / 实惠区间，但价格不一，请于下单前确认标示价格。',
        },
        {
          q: '所有食品都清真吗？',
          a: '请向目标摊位确认清真状态、配料与制作方式；市场整体条目不能认证每道菜。',
        },
      ],
    },
  },

  /* ───────────────────────── half-day ───────────────────────── */
  'half-day': {
    ms: {
      meta: {
        title: 'Lawatan Separuh Hari Pasar Sentral Sibu: Laluan & Masa',
        description:
          'Lawatan separuh hari di sekitar Pasar Sentral Sibu: sarapan, melihat hasil, berjalan ke tepi sungai Rajang dan Tua Pek Kong. Sesuai perjalanan singkat.',
      },
      kicker: 'Itinerari · Jalan Channel',
      h1: 'Lawatan Separuh Hari Pasar Sentral Sibu',
      lead: 'Jika anda mempunyai masa terhad — dalam perjalanan perniagaan atau singgahan singkat — halaman ini mencadangkan laluan padat 2–3 jam bermula dari pasar.',
      updated: 'Disemak 2026-10-19',
      facts: [
        { label: 'Cadangan masa', value: '2–3 jam' },
        { label: 'Mula', value: 'Pasar Sentral Sibu' },
        { label: 'Tambah', value: 'Tepi sungai Rajang' },
        { label: 'Tambah', value: 'Tua Pek Kong' },
      ],
      blocks: [
        {
          heading: 'Pecahan Masa (Cadangan)',
          paragraphs: [
            '09:00 Tiba & sarapan di gerai makanan pasar (kira-kira 30 minit).',
            '09:45 Lihat hasil segar dan kraftangan (kira-kira 45 minit).',
            '10:30 Berjalan ke Tepi Sungai Rajang (kira-kira 30 minit).',
            '11:00 Tua Pek Kong & kembali (kira-kira 20 minit).',
          ],
          callout:
            'Waktu gerai berbeza; sahkan gerai pilihan jika makanan adalah tujuan utama. Laluan ini anggaran perancangan, bukan jadual tetap.',
        },
        {
          heading: 'Alternatif Hujan',
          paragraphs: [
            'Jika hujan, kekalkan bahagian dalam pasar dan Lembangan berhampiran. Elakkan berjalan tepi sungai apabila cuaca tidak mengizinkan.',
          ],
        },
        {
          heading: 'Nota Penting',
          paragraphs: [
            'Bawa wang kecil, payung dan air minuman.',
            'Sahkan status halal dengan gerai makanan.',
            'Gunakan laluan pejalan kaki yang selamat antara lokasi.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Adakah 2 jam mencukupi?',
          a: 'Ya, untuk lawatan pantas yang merangkumi sarapan, melihat hasil dan berjalan singkat ke tepi sungai. Jika mahu makan dengan lebih santai, rancang 3 jam.',
        },
        {
          q: 'Di manakah tempat menyimpan beg?',
          a: 'Pasar adalah ruang awam; tiada perkhidmatan penyimpanan bagasi disebut di sini. Bawa barang anda bersama anda.',
        },
        {
          q: 'Adakah pasar dibuka pada Isnin?',
          a: 'Waktu umum berbeza antara sumber. Sahkan dengan gerai pilihan atau nombor peta sebelum datang; jangan anggap setiap gerai dibuka setiap hari.',
        },
      ],
    },
    en: {
      meta: {
        title: 'Sibu Central Market Half-Day Itinerary: Route & Timing',
        description:
          'A half-day around Sibu Central Market: breakfast, produce, a Rajang River walk and Tua Pek Kong. Suited to short stops and business trips.',
      },
      kicker: 'Itinerary · Jalan Channel',
      h1: 'Sibu Central Market Half-Day Itinerary',
      lead: 'If you have limited time — on a business trip or a brief stop — this page suggests a compact 2–3 hour route starting from the market.',
      updated: 'Checked 2026-10-19',
      facts: [
        { label: 'Suggested time', value: '2–3 hours' },
        { label: 'Start', value: 'Sibu Central Market' },
        { label: 'Add', value: 'Rajang River' },
        { label: 'Add', value: 'Tua Pek Kong' },
      ],
      blocks: [
        {
          heading: 'Time Breakdown (Suggested)',
          paragraphs: [
            '09:00 Arrive & breakfast at a market food stall (about 30 min).',
            '09:45 Browse fresh produce and crafts (about 45 min).',
            '10:30 Walk to the Rajang River front (about 30 min).',
            '11:00 Tua Pek Kong Temple & return (about 20 min).',
          ],
          callout:
            'Stall hours vary; confirm your preferred stall if food is your main reason. This route is a planning estimate, not a fixed schedule.',
        },
        {
          heading: 'Rainy-Day Alternative',
          paragraphs: [
            'If it rains, keep to the indoor market and nearby Lembangan. Avoid the riverfront walk when the weather does not permit.',
          ],
        },
        {
          heading: 'Key Notes',
          paragraphs: [
            'Carry small cash, an umbrella and drinking water.',
            'Confirm halal status with food stalls.',
            'Use safe pedestrian routes between spots.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Is 2 hours enough?',
          a: 'Yes, for a quick visit covering breakfast, browsing produce and a short riverfront walk. If you want a more relaxed meal, plan for 3 hours.',
        },
        {
          q: 'Where can I store my bag?',
          a: 'The market is a public space; no luggage storage service is mentioned here. Keep your belongings with you.',
        },
        {
          q: 'Is the market open on Mondays?',
          a: 'General hours differ between sources. Confirm with your chosen stall or the Maps number before coming; do not assume every stall opens daily.',
        },
      ],
    },
    zh: {
      meta: {
        title: '诗巫中央市场半日游｜路线与时间规划',
        description:
          '诗巫中央市场半日游：早餐、看货、拉让江滨散步与大伯公庙。适合短暂停留与商务出行。',
      },
      kicker: '行程规划 · Jalan Channel',
      h1: '诗巫中央市场半日游规划',
      lead: '若你时间有限——商务出差或短暂停留——本页建议一条以市场为起点的 2–3 小时紧凑路线。',
      updated: '核对于 2026-10-19',
      facts: [
        { label: '建议时间', value: '2–3 小时' },
        { label: '起点', value: '诗巫中央市场' },
        { label: '可加', value: '拉让江' },
        { label: '可加', value: '大伯公庙' },
      ],
      blocks: [
        {
          heading: '时间分配（建议）',
          paragraphs: [
            '09:00 到达并在市场熟食摊位吃早餐（约 30 分钟）。',
            '09:45 浏览生鲜与手工艺品（约 45 分钟）。',
            '10:30 步行至拉让江滨（约 30 分钟）。',
            '11:00 大伯公庙后返回（约 20 分钟）。',
          ],
          callout:
            '各摊位时间不定；若用餐是主要目的，请确认目标摊位。此路线为规划估计，非固定时刻表。',
        },
        {
          heading: '雨天备选',
          paragraphs: [
            '若下雨，保留室内市场与市场旁 Lembangan。天气不允许时避免江滨散步。',
          ],
        },
        {
          heading: '重点提示',
          paragraphs: [
            '携带零钱、雨伞与饮水。',
            '向熟食摊位确认清真状态。',
            '地点之间使用安全的人行步道。',
          ],
        },
      ],
      faqs: [
        {
          q: '2 小时够吗？',
          a: '够，用于涵盖早餐、看货与短程江滨散步的快览。若想更从容用餐，请安排 3 小时。',
        },
        {
          q: '行李可以寄放吗？',
          a: '市场为公共空间，此处未提及行李寄存服务。请随身携带物品。',
        },
        {
          q: '星期一市场开门吗？',
          a: '整体时间在来源间不一致。到访前请与目标摊位或地图电话确认；不要假定每个摊位每日都开。',
        },
      ],
    },
  },

  /* ───────────────────────── river-walk ───────────────────────── */
  'rajang-river-walk': {
    ms: {
      meta: {
        title: 'Berjalan Tepi Sungai Rajang: Dari Pasar Sentral Sibu',
        description:
          'Laluan berjalan kaki dari Pasar Sentral Sibu ke tepi sungai Rajang: Esplanade Rejang, mercu tanda dan petua. Berdasarkan cuaca dan akses semasa.',
      },
      kicker: 'Tepi Sungai · Sibu',
      h1: 'Berjalan Tepi Sungai Rajang',
      lead: 'Dari Pasar Sentral Sibu, anda boleh berjalan kaki ke tepi sungai Rajang untuk melihat Esplanade Rejang dan mercu tanda bandar. Halaman ini mengumpulkan petua laluan.',
      updated: 'Disemak 2026-10-19',
      facts: [
        { label: 'Mula', value: 'Pasar Sentral Sibu' },
        { label: 'Destinasi', value: 'Esplanade Rejang' },
        { label: 'Jarak', value: 'Semak peta berjalan' },
        { label: 'Cuaca', value: 'Semak ramalan' },
      ],
      blocks: [
        {
          heading: 'Laluan Dicadangkan',
          paragraphs: [
            'Keluar pasar ke arah tebing sungai dan ikut laluan pejalan kaki bersebelahan Jalan Channel.',
            'Esplanade Rejang menawarkan pemandangan sungai Rajang — pertimbangkan mengikut cuaca dan akses semasa.',
          ],
          bullets: [
            'Gunakan lintasan yang selamat.',
            'Bawa payung dan air minuman.',
            'Semak cuaca sebelum berjalan jauh.',
          ],
        },
        {
          heading: 'Mercu Tanda Berdekatan',
          paragraphs: [
            'Sibu mempunyai mercu tanda bandar di sepanjang tebing sungai. Pilihan bergantung pada akses semasa; semak secara berasingan.',
          ],
          callout:
            'Laluan ini anggaran perancangan. Jangan anggap setiap laluan atau faciliti dibuka; sahkan sebelum pergi.',
        },
      ],
      faqs: [
        {
          q: 'Berapa jauh dari pasar ke tepi sungai?',
          a: 'Jarak bergantung kepada laluan pejalan kaki yang dipilih. Gunakan aplikasi peta dengan destinasi "Esplanade Rejang, Sibu" untuk anggaran jarak dan masa.',
        },
        {
          q: 'Bolehkah berjalan pada waktu malam?',
          a: 'Tebing sungai mempunyai pencahayaan tertentu, tetapi semak keadaan semasa. Berjalan dalam kumpulan kecil dan elakkan kawasan sunyi.',
        },
        {
          q: 'Selamatkah untuk keluarga?',
          a: 'Laluan pejalan kaki umumnya sesuai, tetapi jaga kanak-kanak berhampiran air. Sahkan keadaan laluan selepas hujan.',
        },
      ],
    },
    en: {
      meta: {
        title: 'Rajang River Walk: From Sibu Central Market',
        description:
          'A walking route from Sibu Central Market to the Rajang River front: Rejang Esplanade, landmarks and tips. Based on weather and current access.',
      },
      kicker: 'Riverfront · Sibu',
      h1: 'Rajang River Walk',
      lead: 'From Sibu Central Market you can walk to the Rajang River front to see the Rejang Esplanade and town landmarks. This page gathers route tips.',
      updated: 'Checked 2026-10-19',
      facts: [
        { label: 'Start', value: 'Sibu Central Market' },
        { label: 'Destination', value: 'Rejang Esplanade' },
        { label: 'Distance', value: 'Check walking map' },
        { label: 'Weather', value: 'Check forecast' },
      ],
      blocks: [
        {
          heading: 'Suggested Route',
          paragraphs: [
            'Leave the market toward the river bank and follow the pedestrian route beside Jalan Channel.',
            'The Rejang Esplanade offers views of the Rajang River — consider it according to weather and current access.',
          ],
          bullets: [
            'Use safe crossings.',
            'Carry an umbrella and drinking water.',
            'Check the weather before a long walk.',
          ],
        },
        {
          heading: 'Nearby Landmarks',
          paragraphs: [
            'Sibu has town landmarks along the river bank. Options depend on current access; check them separately.',
          ],
          callout:
            'This route is a planning estimate. Do not assume every path or facility is open; confirm before going.',
        },
      ],
      faqs: [
        {
          q: 'How far is the river from the market?',
          a: 'The distance depends on the walking route chosen. Use a map app with the destination "Rejang Esplanade, Sibu" for a distance and time estimate.',
        },
        {
          q: 'Can I walk at night?',
          a: 'The riverfront has some lighting, but check current conditions. Walk in small groups and avoid quiet areas.',
        },
        {
          q: 'Is it safe for families?',
          a: 'The pedestrian route is generally suitable, but supervise children near water. Confirm path conditions after rain.',
        },
      ],
    },
    zh: {
      meta: {
        title: '拉让江滨散步｜从诗巫中央市场出发',
        description:
          '从诗巫中央市场步行到拉让江滨的路线：拉让江滨公园、地标与提示。视天气与现场通行情况而定。',
      },
      kicker: '河滨 · 诗巫',
      h1: '拉让江滨散步指南',
      lead: '从诗巫中央市场可步行至拉让江滨，欣赏拉让江滨公园与市区地标。本页汇总路线提示。',
      updated: '核对于 2026-10-19',
      facts: [
        { label: '起点', value: '诗巫中央市场' },
        { label: '终点', value: '拉让江滨公园' },
        { label: '距离', value: '查询步行地图' },
        { label: '天气', value: '查看预报' },
      ],
      blocks: [
        {
          heading: '建议路线',
          paragraphs: [
            '从市场朝江岸方向离开，沿 Jalan Channel 旁的人行步道前行。',
            '拉让江滨公园可欣赏拉让江景——请根据天气与现场通行情况安排。',
          ],
          bullets: [
            '使用安全的过街位置。',
            '携带雨伞与饮水。',
            '长距离步行前查天气。',
          ],
        },
        {
          heading: '周边地标',
          paragraphs: [
            '诗巫江岸沿线有市区地标。可否参观取决于现场通行，请分别核对。',
          ],
          callout:
            '此路线为规划估计。不要假定每条步道或设施都开放；出发前请确认。',
        },
      ],
      faqs: [
        {
          q: '市场到江边多远？',
          a: '距离取决于所选步行路线。请用地图应用以「拉让江滨公园，诗巫」为目的地，获取距离与时间估计。',
        },
        {
          q: '可以晚上散步吗？',
          a: '江滨有一定照明，但请查看现场状况。建议结伴并避开僻静区域。',
        },
        {
          q: '适合亲子吗？',
          a: '人行步道大体合适，但靠近水边请看护儿童。雨后请确认步道路况。',
        },
      ],
    },
  },
};

export function getTopic(id: TopicId, locale: Locale): TopicContent {
  return TOPICS[id][locale];
}

export function topicSlug(id: TopicId): string {
  return TOPIC_SLUGS[id] ?? id;
}

export function topicExists(id: TopicId): boolean {
  return Object.prototype.hasOwnProperty.call(TOPICS, id);
}
