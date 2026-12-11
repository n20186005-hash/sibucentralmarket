import type { Locale } from './config';

export type VisitKind = 'public' | 'park' | 'worship' | 'museum' | 'market' | 'bridge' | 'host' | 'terminal' | 'stadium';
type Localized = Record<Locale, string>;
type VisitDetails = { hours?: Localized; fee?: Localized; source?: string };

export const visitKinds: Record<string, VisitKind | undefined> = {
  'al-qadim-mosque': 'worship', 'an-nur-mosque': 'worship',
  'bawang-assan-longhouses': 'host',
  'bukit-aup-jubilee-park': 'park', 'bukit-lima-nature-reserve': 'park',
  'chiang-chuan-garden': 'park', 'ku-tien-memorial-garden': 'park',
  'permai-lake-garden': 'park',
  'durin-bridge': 'bridge', 'lanang-bridge': 'bridge',
  'fu-ling-methodist-church': 'worship', 'jade-dragon-temple': 'worship',
  'masland-methodist-church': 'worship', 'sacred-heart-cathedral': 'worship',
  'sri-maha-mariamman-temple': 'worship', 'tan-hua-hu-temple': 'worship', 'tua-pek-kong-temple': 'worship',
  'lau-king-howe-hospital-memorial-museum': 'museum',
  'sibu-civic-centre-heritage-museum': 'museum', 'sibu-heritage-centre': 'museum',
  'sibu-express-boat-terminal': 'terminal', 'sibu-night-market': 'market',
  'tun-zaidi-stadium': 'stadium',
};

export const visitDetails: Record<string, VisitDetails | undefined> = {
  'bukit-aup-jubilee-park': {
    fee: {
      ms: 'Kadar tempahan majlis ialah RM20 bagi setiap ruang barbeku setiap sesi dan RM30 bagi setiap tapak perkhemahan sehari.',
      en: 'Council facility hire is RM20 per barbecue bay per session and RM30 per campsite per day.',
      zh: '市议会公布的设施预约费为每个烧烤位每场 RM20、每个露营位每天 RM30。',
    },
    source: 'https://smc.gov.my/web/subpage/webpage_view/90',
  },
  'bukit-lima-nature-reserve': {
    hours: {
      ms: 'Gunakan laluan Fasa 1 yang dibuka. Rangkaian denai lama ditutup untuk penyelenggaraan.',
      en: 'Use the designated open Phase 1 routes. The old trail network is closed for maintenance.',
      zh: '可走第一期已开放路线。旧步道网络因维修关闭。',
    },
    source: 'https://dayakdaily.com/swak-forestry-corporation-clarifies-old-bukit-lima-trail-closed-for-months-upgrading-works-to-begin-in-2027/',
  },
  'masland-methodist-church': {
    hours: {
      ms: 'Jadual gereja menyenaraikan ibadat bahasa Mandarin pada 07:00, 09:30 dan 19:00, serta bahasa Melayu pada 09:30.',
      en: 'The church lists Mandarin services at 07:00, 09:30 and 19:00 and a Malay service at 09:30.',
      zh: '年议会公布的崇拜时段为华语 07:00、09:30、19:00，马来语 09:30。',
    },
    source: 'https://www.sarawakmethodist.org/%E7%A6%8F%E6%BA%90%E5%A0%82-masland-methodist-church/',
  },
  'lau-king-howe-hospital-memorial-museum': {
    hours: {
      ms: 'Selasa hingga Ahad 09:00–17:00. Tutup pada Isnin dan cuti umum.',
      en: 'Tuesday to Sunday, 09:00–17:00. Closed on Mondays and public holidays.',
      zh: '周二至周日 09:00–17:00，周一及公共假期闭馆。',
    },
    source: 'https://lkhhmm.org/the-committee/',
  },
  'sibu-civic-centre-heritage-museum': {
    hours: {
      ms: 'Ditutup untuk pengubahsuaian. Pembukaan semula disasarkan pada Jun 2028.',
      en: 'Closed for renovation. Reopening is targeted for June 2028.',
      zh: '翻修期间关闭，计划于2028年6月重新开放。',
    },
    fee: {
      ms: 'Lawatan dalam bangunan tidak dijalankan sepanjang penutupan.',
      en: 'Interior visits are suspended during the closure.',
      zh: '闭馆期间暂停馆内参观。',
    },
    source: 'https://www.theborneopost.com/2026/12/09/sibu-civic-centre-set-to-reopen-by-june-2028/',
  },
  'sibu-heritage-centre': {
    hours: {
      ms: 'Lembaga Pelancongan Sarawak menyenaraikan 09:00–17:00 setiap hari.',
      en: 'Sarawak Tourism Board lists daily opening from 09:00 to 17:00.',
      zh: '砂拉越旅游局公布的开放时间为每日 09:00–17:00。',
    },
    source: 'https://www.sarawaktourism.com/web/things-to-do/thing-view/culture/local-handicrafts-and-heritage-centres/sibu-heritage-centre',
  },
};

type VisitorAdvice = {
  hours: Localized;
  fee: Localized;
  note: Localized;
};

export const visitorAdvice: Record<VisitKind, VisitorAdvice> = {
  public: {
    hours: { ms: 'Pilih waktu siang untuk membaca papan tanda dan mengikut laluan awam.', en: 'Go in daylight to read the signs and follow the public paths.', zh: '建议白天到访，方便看清题刻和公共步道。' },
    fee: { ms: 'Untuk lawatan sendiri, gunakan laluan dan ruang awam. Rujuk penganjur jika datang untuk acara.', en: 'For a self-guided visit, use the public paths and spaces. Check with organisers for event admission.', zh: '自行参观可走公共步道。参加活动时，查主办方公布的入场安排。' },
    note: { ms: 'Gunakan lintasan pejalan kaki dan beri laluan kepada orang yang melalui kawasan ini.', en: 'Use marked crossings and leave room for people passing through.', zh: '走有标识的过街处，在通道上给往来行人留出空间。' },
  },
  park: {
    hours: { ms: 'Datang semasa terang dan semak papan waktu di pintu masuk sebelum memulakan laluan.', en: 'Arrive in daylight and check the entrance notice before starting your walk.', zh: '白天到园，进步道前先看入口的开放公告。' },
    fee: { ms: 'Semak notis di pintu masuk untuk kadar lawatan. Untuk sewaan kemudahan, rujuk pengurusan taman.', en: 'Check entrance notices for admission and ask park management about facility hire.', zh: '入园收费看入口公告。需要租用设施时，向园方查询预约费用。' },
    note: { ms: 'Bawa air, pakai kasut yang mencengkam dan gunakan laluan yang dibuka selepas hujan.', en: 'Bring water, wear shoes with grip and stick to open paths after rain.', zh: '带水、穿防滑鞋。雨后沿开放的步道走。' },
  },
  worship: {
    hours: { ms: 'Untuk masuk, semak waktu lawatan, ibadat atau upacara dengan pihak tempat ibadat.', en: 'Ask the place of worship about visitor access around services or ceremonies.', zh: '想入内参观时，先向庙方、寺方或教会查询礼拜及访客时段。' },
    fee: { ms: 'Tanya petugas di pintu masuk tentang aturan lawatan atau sumbangan.', en: 'Ask at the entrance about visitor arrangements or donations.', zh: '参观安排及功德捐款可在入口向现场人员询问。' },
    note: { ms: 'Berpakaian sopan, beri ruang kepada jemaah dan ikut arahan tentang kasut serta kamera.', en: 'Dress respectfully, give worshippers space and follow footwear and photography rules.', zh: '衣着得体，给礼拜者留出空间，并遵守鞋履和拍摄规定。' },
  },
  museum: {
    hours: { ms: 'Semak waktu galeri dan hari tutup sebelum bertolak.', en: 'Check the gallery hours and closure days before leaving.', zh: '出发前查看展厅开放时间和闭馆日。' },
    fee: { ms: 'Semak aturan masuk, lawatan kumpulan dan sebarang sumbangan di kaunter muzium.', en: 'Ask the museum desk about admission, group visits and donations.', zh: '入馆、团体参观和捐款安排可向馆方柜台查询。' },
    note: { ms: 'Mulakan dengan pameran pengenalan dan ikut peraturan foto di setiap galeri.', en: 'Start with the introductory displays and follow each gallery’s photography rules.', zh: '从导览展区看起，拍照时遵守各展厅规定。' },
  },
  market: {
    hours: { ms: 'Rancang lawatan pada waktu petang atau malam, apabila gerai mula berniaga.', en: 'Plan an evening visit, when the stalls begin trading.', zh: '傍晚到访，摊位开始营业后再逛。' },
    fee: { ms: 'Sediakan wang untuk makanan dan barangan yang dibeli terus daripada peniaga.', en: 'Budget for food and goods purchased directly from the stalls.', zh: '按想吃的摊位和要买的商品准备预算，直接向摊商付款。' },
    note: { ms: 'Bawa wang kecil dan tanya peniaga tentang bahan makanan sebelum membeli jika perlu.', en: 'Bring small notes and ask vendors about ingredients if needed.', zh: '可备小额现金，有饮食限制时先向摊主问清配料。' },
  },
  bridge: {
    hours: { ms: 'Rancang lintasan pada siang hari dan semak notis jalan sebelum memandu.', en: 'Plan a daylight crossing and check road notices before driving.', zh: '安排白天经过，开车前看当日道路公告。' },
    fee: { ms: 'Rancang kos perjalanan mengikut laluan jalan raya dan lokasi berhenti.', en: 'Budget for the drive and any planned stops.', zh: '按行驶路线和沿途停留安排交通开支。' },
    note: { ms: 'Jangan berhenti untuk bergambar di atas jambatan. Gunakan tempat berhenti yang sah.', en: 'Keep moving across the bridge and stop for photographs only where parking is legal.', zh: '驶过桥面后再找合法停车点拍照。' },
  },
  host: {
    hours: { ms: 'Lawatan mengikut janji temu dengan tuan rumah.', en: 'Arrange the visit time in advance with your host.', zh: '到访时间提前与长屋接待方约定。' },
    fee: { ms: 'Minta sebut harga untuk lawatan, makanan dan penginapan daripada program inap desa.', en: 'Ask the homestay programme for a quote covering the visit, meals and any overnight stay.', zh: '向民宿计划分别询问参观、餐食和住宿报价。' },
    note: { ms: 'Minta izin sebelum merakam penghuni atau memasuki ruang keluarga.', en: 'Ask permission before photographing residents or entering family areas.', zh: '拍摄住户或进入家庭空间前先征得同意。' },
  },
  terminal: {
    hours: { ms: 'Semak pelepasan hari yang sama dengan pengendali di kaunter terminal.', en: 'Check same-day departures with operators at the terminal counter.', zh: '当天班次以码头售票柜台的船公司信息为准。' },
    fee: { ms: 'Tambang bergantung pada laluan. Tanya kaunter tentang harga dan aturan bagasi.', en: 'Fares depend on the route. Ask the counter about prices and luggage arrangements.', zh: '船票按航线计价，票价与行李安排请在柜台查询。' },
    note: { ms: 'Sediakan masa untuk membeli tiket dan kekal di luar jejantas penumpang jika berjalan-jalan.', en: 'Allow time to buy tickets and stay clear of the boarding ramps if you are sightseeing.', zh: '乘船请留出购票时间，观景时避开登船坡道。' },
  },
  stadium: {
    hours: { ms: 'Ikut jadual acara dan waktu pintu dibuka oleh penganjur.', en: 'Follow the event schedule and the organiser’s gate-opening time.', zh: '按赛事日程和主办方公布的开门时间安排到场。' },
    fee: { ms: 'Semak harga tiket dan tempat duduk dengan penganjur acara.', en: 'Check tickets and seating with the event organiser.', zh: '门票和座位安排请查活动主办方。' },
    note: { ms: 'Gunakan pintu penonton dan kekal di luar trek apabila pertandingan berlangsung.', en: 'Use the spectator gate and stay off the track during events.', zh: '走观众入口，赛事进行时留在看台和指定区域。' },
  },
};
