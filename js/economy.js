const LIFE_STORAGE_KEY = 'skybound_life_state_v1';

export const RESTAURANT_MENU = [
  { id: 'foodSoup', price: 18, hunger: 32, energy: 10, icon: '🍲' },
  { id: 'foodGrill', price: 34, hunger: 58, energy: 18, icon: '🍖' },
  { id: 'foodFeast', price: 52, hunger: 90, energy: 35, icon: '👑' },
];

export const CAFE_MENU = [
  { id: 'foodLatte', price: 16, hunger: 12, energy: 34, icon: '☕' },
  { id: 'foodCake', price: 24, hunger: 32, energy: 20, icon: '🍰' },
  { id: 'foodJuice', price: 14, hunger: 18, energy: 22, icon: '🧃' },
];

export const FURNITURE_CATALOG = [
  { id: 'sofa', labelKey: 'furnSofa', price: 65, icon: '🛋️' },
  { id: 'lamp', labelKey: 'furnLamp', price: 40, icon: '💡' },
  { id: 'plant', labelKey: 'furnPlant', price: 35, icon: '🪴' },
  { id: 'rug', labelKey: 'furnRug', price: 45, icon: '🧶' },
  { id: 'table', labelKey: 'furnTable', price: 50, icon: '🪵' },
  { id: 'painting', labelKey: 'furnPainting', price: 55, icon: '🖼️' },
];

export const PROJECTS_CATALOG = [
  { id: 'bizJuice', titleKey: 'bizJuiceTitle', descKey: 'bizJuiceDesc', price: 140, ratePerMin: 18, color: '#2ec4b6', icon: '🧃' },
  { id: 'bizBakery', titleKey: 'bizBakeryTitle', descKey: 'bizBakeryDesc', price: 280, ratePerMin: 34, color: '#f4a261', icon: '🥐' },
  { id: 'bizGift', titleKey: 'bizGiftTitle', descKey: 'bizGiftDesc', price: 480, ratePerMin: 56, color: '#9b72ff', icon: '🎁' },
  { id: 'bizArcade', titleKey: 'bizArcadeTitle', descKey: 'bizArcadeDesc', price: 750, ratePerMin: 85, color: '#e76f51', icon: '🎡' },
];

export const QURAN_RECITERS = [
  {
    id: 'sudais',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameEn: 'Sheikh Abdul Rahman Al-Sudais',
    baseUrl: 'https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/',
    fallbackBaseUrl: 'https://download.quranicaudio.com/quran/abdurrahmaan_as-sudays/',
  },
  {
    id: 'muaiqly',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    baseUrl: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/',
    fallbackBaseUrl: 'https://server12.mp3quran.net/maher/',
  },
  {
    id: 'dosari',
    nameAr: 'الشيخ ياسر الدوسري',
    nameEn: 'Sheikh Yasser Al-Dosari',
    baseUrl: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/',
    fallbackBaseUrl: 'https://download.quranicaudio.com/quran/yasser_ad-dussary/',
  },
  {
    id: 'ghamdi',
    nameAr: 'الشيخ سعد الغامدي',
    nameEn: 'Sheikh Saad Al-Ghamdi',
    baseUrl: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/',
    fallbackBaseUrl: 'https://download.quranicaudio.com/quran/sa3d_al-ghaamidi/complete/',
  },
  {
    id: 'husary',
    nameAr: 'الشيخ محمود خليل الحصري',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary',
    baseUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/',
    fallbackBaseUrl: 'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/',
  },
  {
    id: 'abdulbasit',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameEn: 'Sheikh Abdul Basit Abdul Samad',
    baseUrl: 'https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/',
    fallbackBaseUrl: 'https://download.quranicaudio.com/quran/abdulbaset_mujawwad/',
  },
  {
    id: 'minshawi',
    nameAr: 'الشيخ محمد صديق المنشاوي',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    baseUrl: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/',
    fallbackBaseUrl: 'https://server10.mp3quran.net/minsh/',
  },
  {
    id: 'ajmi',
    nameAr: 'الشيخ أحمد بن علي العجمي',
    nameEn: 'Sheikh Ahmad Al-Ajmi',
    baseUrl: 'https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/',
    fallbackBaseUrl: 'https://server10.mp3quran.net/ajm/',
  },
];

const RAW_SURAH_NAMES = [
  ['الفاتحة', 'Al-Fatihah'], ['البقرة', 'Al-Baqarah'], ['آل عمران', 'Aal-Imran'], ['النساء', 'An-Nisa'],
  ['المائدة', 'Al-Maidah'], ['الأنعام', 'Al-Anam'], ['الأعراف', 'Al-Araf'], ['الأنفال', 'Al-Anfal'],
  ['التوبة', 'At-Tawbah'], ['يونس', 'Yunus'], ['هود', 'Hud'], ['يوسف', 'Yusuf'],
  ['الرعد', 'Ar-Rad'], ['إبراهيم', 'Ibrahim'], ['الحجر', 'Al-Hijr'], ['النحل', 'An-Nahl'],
  ['الإسراء', 'Al-Isra'], ['الكهف', 'Al-Kahf'], ['مريم', 'Maryam'], ['طه', 'Ta-Ha'],
  ['الأنبياء', 'Al-Anbiya'], ['الحج', 'Al-Hajj'], ['المؤمنون', 'Al-Muminun'], ['النور', 'An-Nur'],
  ['الفرقان', 'Al-Furqan'], ['الشعراء', 'Ash-Shuara'], ['النمل', 'An-Naml'], ['القصص', 'Al-Qasas'],
  ['العنكبوت', 'Al-Ankabut'], ['الروم', 'Ar-Rum'], ['لقمان', 'Luqman'], ['السجدة', 'As-Sajdah'],
  ['الأحزاب', 'Al-Ahzab'], ['سبأ', 'Saba'], ['فاطر', 'Fatir'], ['يس', 'Ya-Sin'],
  ['الصافات', 'As-Saffat'], ['ص', 'Sad'], ['الزمر', 'Az-Zumar'], ['غافر', 'Ghafir'],
  ['فصلت', 'Fussilat'], ['الشورى', 'Ash-Shura'], ['الزخرف', 'Az-Zukhruf'], ['الدخان', 'Ad-Dukhan'],
  ['الجاثية', 'Al-Jathiyah'], ['الأحقاف', 'Al-Ahqaf'], ['محمد', 'Muhammad'], ['الفتح', 'Al-Fath'],
  ['الحجرات', 'Al-Hujurat'], ['ق', 'Qaf'], ['الذاريات', 'Adh-Dhariyat'], ['الطور', 'At-Tur'],
  ['النجم', 'An-Najm'], ['القمر', 'Al-Qamar'], ['الرحمن', 'Ar-Rahman'], ['الواقعة', 'Al-Waqiah'],
  ['الحديد', 'Al-Hadid'], ['المجادلة', 'Al-Mujadilah'], ['الحشر', 'Al-Hashr'], ['الممتحنة', 'Al-Mumtahanah'],
  ['الصف', 'As-Saff'], ['الجمعة', 'Al-Jumuah'], ['المنافقون', 'Al-Munafiqun'], ['التغابن', 'At-Taghabun'],
  ['الطلاق', 'At-Talaq'], ['التحريم', 'At-Tahrim'], ['الملك', 'Al-Mulk'], ['القلم', 'Al-Qalam'],
  ['الحاقة', 'Al-Haqqah'], ['المعارج', 'Al-Maarij'], ['نوح', 'Nuh'], ['الجن', 'Al-Jinn'],
  ['المزمل', 'Al-Muzzammil'], ['المدثر', 'Al-Muddaththir'], ['القيامة', 'Al-Qiyamah'], ['الإنسان', 'Al-Insan'],
  ['المرسلات', 'Al-Mursalat'], ['النبأ', 'An-Naba'], ['النازعات', 'An-Naziat'], ['عبس', 'Abasa'],
  ['التكوير', 'At-Takwir'], ['الانفطار', 'Al-Infitar'], ['المطففين', 'Al-Mutaffifin'], ['الانشقاق', 'Al-Inshiqaq'],
  ['البروج', 'Al-Buruj'], ['الطارق', 'At-Tariq'], ['الأعلى', 'Al-Ala'], ['الغاشية', 'Al-Ghashiyah'],
  ['الفجر', 'Al-Fajr'], ['البلد', 'Al-Balad'], ['الشمس', 'Ash-Shams'], ['الليل', 'Al-Layl'],
  ['الضحى', 'Ad-Duha'], ['الشرح', 'Ash-Sharh'], ['التين', 'At-Tin'], ['العلق', 'Al-Alaq'],
  ['القدر', 'Al-Qadr'], ['البينة', 'Al-Bayyinah'], ['الزلزلة', 'Az-Zalzalah'], ['العاديات', 'Al-Adiyat'],
  ['القارعة', 'Al-Qariah'], ['التكاثر', 'At-Takathur'], ['العصر', 'Al-Asr'], ['الهمزة', 'Al-Humazah'],
  ['الفيل', 'Al-Fil'], ['قريش', 'Quraysh'], ['الماعون', 'Al-Maun'], ['الكوثر', 'Al-Kawthar'],
  ['الكافرون', 'Al-Kafirun'], ['النصر', 'An-Nasr'], ['المسد', 'Al-Masad'], ['الإخلاص', 'Al-Ikhlas'],
  ['الفلق', 'Al-Falaq'], ['الناس', 'An-Nas'],
];

export const QURAN_SURAHS = RAW_SURAH_NAMES.map(([ar, en], idx) => ({
  num: idx + 1,
  code: String(idx + 1).padStart(3, '0'),
  ar,
  en,
}));

export function buildQuranAudioUrls(reciterId, surahNum) {
  const reciter = QURAN_RECITERS.find((r) => r.id === reciterId) || QURAN_RECITERS[0];
  const n = Math.max(1, Math.min(114, Math.floor(Number(surahNum) || 1)));
  const code = String(n).padStart(3, '0');
  return {
    reciter,
    surah: QURAN_SURAHS[n - 1],
    url: `${reciter.baseUrl}${code}.mp3`,
    fallbackUrl: `${reciter.fallbackBaseUrl}${code}.mp3`,
  };
}

export const DHIKR_PHRASES = [
  { key: 'dhikrSubhan' },
  { key: 'dhikrHamd' },
  { key: 'dhikrAkbar' },
  { key: 'dhikrTahlil' },
  { key: 'dhikrIstighfar' },
  { key: 'dhikrSalawat' },
];

const CHEF_INGREDIENTS = [
  { id: 'ingBread', icon: '🍞' },
  { id: 'ingMeat', icon: '🥩' },
  { id: 'ingCheese', icon: '🧀' },
  { id: 'ingLettuce', icon: '🥬' },
  { id: 'ingTomato', icon: '🍅' },
  { id: 'ingSauce', icon: '🥫' },
];

export function defaultLifeState() {
  return {
    wallet: 140,
    energy: 100,
    hunger: 100,
    ownedFurniture: [],
    placedFurniture: [],
    houseAccessMode: 'open',
    allowedNames: [],
    allowedPeerIds: [],
    ownedProjects: [],
    activeProjectId: '',
    projectBank: 0,
    tasbihCount: 0,
    quranReciterId: 'sudais',
    quranSurahNum: 1,
    quranAutoPlay: true,
  };
}

export function loadLifeState() {
  const def = defaultLifeState();
  if (typeof localStorage === 'undefined') return def;
  try {
    const raw = localStorage.getItem(LIFE_STORAGE_KEY);
    if (!raw) return def;
    const parsed = JSON.parse(raw);
    const validReciter = QURAN_RECITERS.some((r) => r.id === parsed.quranReciterId)
      ? parsed.quranReciterId
      : def.quranReciterId;
    const surahNum = Number.isInteger(parsed.quranSurahNum) && parsed.quranSurahNum >= 1 && parsed.quranSurahNum <= 114
      ? parsed.quranSurahNum
      : def.quranSurahNum;
    return {
      wallet: Number.isFinite(parsed.wallet) ? Math.max(0, Math.round(parsed.wallet)) : def.wallet,
      energy: Number.isFinite(parsed.energy) ? Math.max(0, Math.min(100, parsed.energy)) : def.energy,
      hunger: Number.isFinite(parsed.hunger) ? Math.max(0, Math.min(100, parsed.hunger)) : def.hunger,
      ownedFurniture: Array.isArray(parsed.ownedFurniture) ? parsed.ownedFurniture : [],
      placedFurniture: Array.isArray(parsed.placedFurniture) ? parsed.placedFurniture : [],
      houseAccessMode: ['open', 'whitelist', 'locked'].includes(parsed.houseAccessMode)
        ? parsed.houseAccessMode
        : 'open',
      allowedNames: Array.isArray(parsed.allowedNames) ? parsed.allowedNames.slice(0, 20) : [],
      allowedPeerIds: Array.isArray(parsed.allowedPeerIds) ? parsed.allowedPeerIds.slice(0, 20) : [],
      ownedProjects: Array.isArray(parsed.ownedProjects) ? parsed.ownedProjects : [],
      activeProjectId: typeof parsed.activeProjectId === 'string' ? parsed.activeProjectId : '',
      projectBank: Number.isFinite(parsed.projectBank) ? Math.max(0, parsed.projectBank) : 0,
      tasbihCount: Number.isFinite(parsed.tasbihCount) ? Math.max(0, Math.round(parsed.tasbihCount)) : 0,
      quranReciterId: validReciter,
      quranSurahNum: surahNum,
      quranAutoPlay: parsed.quranAutoPlay !== undefined ? !!parsed.quranAutoPlay : true,
    };
  } catch {
    return def;
  }
}

export function sha256Hex(str) {
  const bytes = new TextEncoder().encode(String(str));
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const msg = new Uint8Array(paddedLen);
  msg.set(bytes);
  msg[bytes.length] = 0x80;
  const view = new DataView(msg.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Uint32Array(64);

  for (let off = 0; off < paddedLen; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return H.map((x) => x.toString(16).padStart(8, '0')).join('');
}

const PALACE_DIGEST = 'fd8182419db31b1261d45ecc49ab5ad7e4bab4edec5ea9cb881c8e129b974664';

export function verifyPalaceKey(raw) {
  return sha256Hex(`sb_vault_7c2e_v9:${String(raw || '')}`) === PALACE_DIGEST;
}

export function saveLifeState(state) {
  if (typeof localStorage === 'undefined' || !state) return;
  try {
    const clean = {
      wallet: state.wallet,
      energy: state.energy,
      hunger: state.hunger,
      ownedFurniture: state.ownedFurniture,
      placedFurniture: state.placedFurniture,
      houseAccessMode: state.houseAccessMode,
      allowedNames: state.allowedNames,
      allowedPeerIds: state.allowedPeerIds,
      ownedProjects: state.ownedProjects,
      activeProjectId: state.activeProjectId,
      projectBank: state.projectBank,
      tasbihCount: state.tasbihCount,
      quranReciterId: state.quranReciterId,
      quranSurahNum: state.quranSurahNum,
      quranAutoPlay: state.quranAutoPlay,
    };
    localStorage.setItem(LIFE_STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore
  }
}

export function resetLifeState() {
  const def = defaultLifeState();
  saveLifeState(def);
  return def;
}

export function buyAndEatFood(state, itemId) {
  const item =
    RESTAURANT_MENU.find((m) => m.id === itemId) ||
    CAFE_MENU.find((m) => m.id === itemId);
  if (!item) return { ok: false, reason: 'invalid' };
  if (!state._royal && state.wallet < item.price) return { ok: false, reason: 'funds' };

  if (!state._royal) state.wallet -= item.price;
  state.hunger = Math.min(100, Math.round(state.hunger + item.hunger));
  state.energy = Math.min(100, Math.round(state.energy + item.energy));
  saveLifeState(state);
  return { ok: true, item };
}

export function buyFurnitureItem(state, itemId) {
  const item = FURNITURE_CATALOG.find((f) => f.id === itemId);
  if (!item) return { ok: false, reason: 'invalid' };
  if (state.ownedFurniture.includes(itemId)) return { ok: false, reason: 'owned' };
  if (!state._royal && state.wallet < item.price) return { ok: false, reason: 'funds' };

  if (!state._royal) state.wallet -= item.price;
  state.ownedFurniture.push(itemId);
  if (!state.placedFurniture.includes(itemId)) {
    state.placedFurniture.push(itemId);
  }
  saveLifeState(state);
  return { ok: true, item };
}

export function toggleFurniturePlaced(state, itemId) {
  if (!state.ownedFurniture.includes(itemId)) return false;
  const idx = state.placedFurniture.indexOf(itemId);
  if (idx >= 0) {
    state.placedFurniture.splice(idx, 1);
  } else {
    state.placedFurniture.push(itemId);
  }
  saveLifeState(state);
  return true;
}

export function buyProject(state, projectId) {
  const biz = PROJECTS_CATALOG.find((p) => p.id === projectId);
  if (!biz) return { ok: false, reason: 'invalid' };
  if (state.ownedProjects.includes(projectId)) return { ok: false, reason: 'owned' };
  if (!state._royal && state.wallet < biz.price) return { ok: false, reason: 'funds' };
  if (!state._royal) state.wallet -= biz.price;
  state.ownedProjects.push(projectId);
  state.activeProjectId = projectId;
  saveLifeState(state);
  return { ok: true, biz };
}

export function tickProjectIncome(state, dtSeconds) {
  if (!Array.isArray(state.ownedProjects) || state.ownedProjects.length === 0) return 0;
  let totalRatePerMin = 0;
  for (const id of state.ownedProjects) {
    const p = PROJECTS_CATALOG.find((item) => item.id === id);
    if (p) totalRatePerMin += p.ratePerMin;
  }
  if (totalRatePerMin <= 0) return 0;
  const earned = (totalRatePerMin / 60) * dtSeconds;
  state.projectBank = Math.min(2500, (state.projectBank || 0) + earned);
  return earned;
}

export function collectProjectProfits(state) {
  const whole = Math.floor(state.projectBank || 0);
  if (whole <= 0) return 0;
  state.projectBank = Math.max(0, state.projectBank - whole);
  state.wallet += whole;
  saveLifeState(state);
  return whole;
}

export function transferCoinsLocal(state, rawAmount) {
  const amount = Math.floor(Number(rawAmount));
  if (!Number.isFinite(amount) || amount < 1 || amount > 10000) {
    return { ok: false, reason: 'invalid' };
  }
  if (!state._royal && state.wallet < amount) {
    return { ok: false, reason: 'funds' };
  }
  if (!state._royal) state.wallet -= amount;
  saveLifeState(state);
  return { ok: true, amount };
}

export function receiveCoinsLocal(state, rawAmount) {
  const amount = Math.floor(Number(rawAmount));
  if (!Number.isFinite(amount) || amount < 1 || amount > 10000) return 0;
  state.wallet += amount;
  saveLifeState(state);
  return amount;
}

export function canVisitorEnterHouse(house, visitorPeerId, visitorName) {
  if (!house) return false;
  if (!house.ownerPeerId || house.ownerPeerId === visitorPeerId) return true;
  if (house.accessMode === 'open') return true;
  if (house.accessMode === 'locked') return false;
  if (visitorPeerId && house.allowedPeerIds?.includes(visitorPeerId)) return true;
  const cleanVisitor = String(visitorName || '').trim().toLowerCase();
  if (
    cleanVisitor &&
    Array.isArray(house.allowedNames) &&
    house.allowedNames.some((n) => String(n).trim().toLowerCase() === cleanVisitor)
  ) {
    return true;
  }
  return false;
}

export function createJobController({
  lifeState,
  t,
  getHouses,
  getMarketBooths,
  getMyHouseId,
  onReward,
  onStatsChanged,
  onToast,
  onSfx,
  onParcelChange,
  onWaypointChange,
  onBannerUpdate,
  onOpenJobsModal,
  onCloseJobsModal,
}) {
  let activeJob = null;
  let modalTimerId = null;

  const stopModalTimer = () => {
    if (modalTimerId) {
      clearInterval(modalTimerId);
      modalTimerId = null;
    }
  };

  const clearWorldJobState = () => {
    stopModalTimer();
    activeJob = null;
    onParcelChange?.(false);
    onWaypointChange?.(0, 0, false);
    onBannerUpdate?.(null);
  };

  const completeJob = (rewardCoins) => {
    clearWorldJobState();
    lifeState.wallet += rewardCoins;
    lifeState.energy = Math.max(0, Math.round(lifeState.energy - 7));
    saveLifeState(lifeState);
    onReward?.(rewardCoins);
    onStatsChanged?.();
    onSfx?.('coin');
    onToast?.(t('jobCompleteToast', { coins: rewardCoins }), 'success');
  };

  const failJob = () => {
    clearWorldJobState();
    onSfx?.('error');
    onToast?.(t('jobFailedToast'), 'warning');
  };

  const renderJobsUI = (container) => {
    if (!container) return;
    container.textContent = '';

    if (activeJob && (activeJob.type === 'chef' || activeJob.type === 'barista' || activeJob.type === 'operator')) {
      if (activeJob.type === 'chef') renderChefGame(container);
      else renderTimingGame(container, activeJob.type === 'operator' ? 48 : 38);
      return;
    }

    const list = document.createElement('div');
    list.className = 'shop-grid';

    const jobs = [
      { id: 'chef', title: t('jobChefTitle'), desc: t('jobChefDesc'), reward: t('jobChefReward'), icon: '👨‍🍳' },
      { id: 'barista', title: t('jobBaristaTitle'), desc: t('jobBaristaDesc'), reward: t('jobBaristaReward'), icon: '☕' },
      { id: 'courier', title: t('jobCourierTitle'), desc: t('jobCourierDesc'), reward: t('jobCourierReward'), icon: '📦' },
      { id: 'crystal', title: t('jobCrystalTitle'), desc: t('jobCrystalDesc'), reward: t('jobCrystalReward'), icon: '💎' },
      { id: 'operator', title: t('jobOperatorTitle'), desc: t('jobOperatorDesc'), reward: t('jobOperatorReward'), icon: '🎡' },
      { id: 'promoter', title: t('jobPromoterTitle'), desc: t('jobPromoterDesc'), reward: t('jobPromoterReward'), icon: '📢' },
    ];

    jobs.forEach((j) => {
      const card = document.createElement('div');
      card.className = 'shop-card';

      const head = document.createElement('div');
      head.className = 'shop-card-top';
      const titleEl = document.createElement('h3');
      titleEl.className = 'shop-card-title';
      titleEl.textContent = `${j.icon} ${j.title}`;

      const pay = document.createElement('span');
      pay.className = 'shop-card-price';
      pay.textContent = j.reward;
      head.append(titleEl, pay);

      const desc = document.createElement('p');
      desc.className = 'shop-card-desc';
      desc.textContent = j.desc;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary btn-sm';
      btn.textContent = t('startJob');
      btn.addEventListener('click', () => startJob(j.id, container));

      card.append(head, desc, btn);
      list.appendChild(card);
    });

    container.appendChild(list);
  };

  const renderChefGame = (container) => {
    stopModalTimer();
    const wrap = document.createElement('div');
    wrap.className = 'minigame-box';

    const top = document.createElement('div');
    top.className = 'minigame-head';
    const title = document.createElement('strong');
    title.textContent = t('chefOrderTitle');
    const timerEl = document.createElement('span');
    timerEl.className = 'job-timer tabular-nums';
    top.append(title, timerEl);

    const seqRow = document.createElement('div');
    seqRow.className = 'order-seq';
    const renderSeq = () => {
      seqRow.textContent = '';
      activeJob.order.forEach((ing, i) => {
        const chip = document.createElement('span');
        chip.className = 'order-step';
        if (i < activeJob.step) chip.classList.add('is-done');
        else if (i === activeJob.step) chip.classList.add('is-current');
        chip.textContent = `${ing.icon} ${t(ing.id)}`;
        seqRow.appendChild(chip);
      });
    };
    renderSeq();

    const btnGrid = document.createElement('div');
    btnGrid.className = 'ingredient-grid';
    CHEF_INGREDIENTS.forEach((ing) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-secondary btn-sm';
      b.textContent = `${ing.icon} ${t(ing.id)}`;
      b.addEventListener('click', () => {
        if (!activeJob || activeJob.type !== 'chef') return;
        const expected = activeJob.order[activeJob.step];
        if (expected && expected.id === ing.id) {
          activeJob.step++;
          onSfx?.('click');
          renderSeq();
          if (activeJob.step >= activeJob.order.length) {
            completeJob(45);
            renderJobsUI(container);
          }
        } else {
          failJob();
          renderJobsUI(container);
        }
      });
      btnGrid.appendChild(b);
    });

    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'btn btn-ghost btn-sm';
    cancel.textContent = t('cancelJob');
    cancel.addEventListener('click', () => {
      clearWorldJobState();
      renderJobsUI(container);
    });

    wrap.append(top, seqRow, btnGrid, cancel);
    container.textContent = '';
    container.appendChild(wrap);

    const tick = () => {
      if (!activeJob || activeJob.type !== 'chef') return stopModalTimer();
      const left = Math.max(0, Math.ceil((activeJob.endsAt - performance.now()) / 1000));
      timerEl.textContent = `${left}s`;
      if (left <= 0) {
        failJob();
        renderJobsUI(container);
      }
    };
    tick();
    modalTimerId = setInterval(tick, 250);
  };

  const renderTimingGame = (container, rewardCoins) => {
    stopModalTimer();
    const wrap = document.createElement('div');
    wrap.className = 'minigame-box';

    const title = document.createElement('strong');
    title.textContent = t('baristaTitle');

    const track = document.createElement('div');
    track.className = 'barista-bar-wrap';
    const zone = document.createElement('div');
    zone.className = 'barista-zone';
    zone.style.left = `${activeJob.zoneStart}%`;
    zone.style.width = `${activeJob.zoneWidth}%`;
    const cursor = document.createElement('div');
    cursor.className = 'barista-cursor';
    track.append(zone, cursor);

    const pourBtn = document.createElement('button');
    pourBtn.type = 'button';
    pourBtn.className = 'btn btn-primary btn-block';
    pourBtn.textContent = t('baristaPourBtn');
    pourBtn.addEventListener('click', () => {
      if (!activeJob) return;
      const pos = activeJob.cursorPos;
      if (pos >= activeJob.zoneStart && pos <= activeJob.zoneStart + activeJob.zoneWidth) {
        completeJob(rewardCoins);
      } else {
        failJob();
      }
      renderJobsUI(container);
    });

    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'btn btn-ghost btn-sm';
    cancel.textContent = t('cancelJob');
    cancel.addEventListener('click', () => {
      clearWorldJobState();
      renderJobsUI(container);
    });

    wrap.append(title, track, pourBtn, cancel);
    container.textContent = '';
    container.appendChild(wrap);

    let lastT = performance.now();
    modalTimerId = setInterval(() => {
      if (!activeJob || (activeJob.type !== 'barista' && activeJob.type !== 'operator')) return stopModalTimer();
      const now = performance.now();
      const dt = (now - lastT) / 1000;
      lastT = now;
      activeJob.cursorPos += activeJob.dir * dt * (activeJob.type === 'operator' ? 128 : 112);
      if (activeJob.cursorPos >= 98) {
        activeJob.cursorPos = 98;
        activeJob.dir = -1;
      } else if (activeJob.cursorPos <= 2) {
        activeJob.cursorPos = 2;
        activeJob.dir = 1;
      }
      cursor.style.left = `${activeJob.cursorPos}%`;
    }, 16);
  };

  const startJob = (jobType, container, houses = null, myHouseId = null) => {
    clearWorldJobState();
    const resolvedHouses = houses || getHouses?.() || [];
    const resolvedBooths = getMarketBooths?.() || [];
    const resolvedMyId = myHouseId ?? getMyHouseId?.() ?? -1;

    if (jobType === 'chef') {
      const order = [];
      for (let i = 0; i < 4; i++) {
        order.push(CHEF_INGREDIENTS[Math.floor(Math.random() * CHEF_INGREDIENTS.length)]);
      }
      activeJob = {
        type: 'chef',
        order,
        step: 0,
        endsAt: performance.now() + 26000,
      };
      onOpenJobsModal?.();
      if (container) renderChefGame(container);
    } else if (jobType === 'barista' || jobType === 'operator') {
      const zoneStart = 28 + Math.random() * 34;
      activeJob = {
        type: jobType,
        zoneStart,
        zoneWidth: jobType === 'operator' ? 22 : 24,
        cursorPos: 5,
        dir: 1,
      };
      onOpenJobsModal?.();
      if (container) renderTimingGame(container, jobType === 'operator' ? 48 : 38);
    } else if (jobType === 'courier') {
      const pool = resolvedHouses.filter((h) => h.id !== resolvedMyId);
      const target = pool.length ? pool[Math.floor(Math.random() * pool.length)] : { id: 1, plotNumber: 2, doorWorld: { x: -50, z: -4 } };
      activeJob = {
        type: 'courier',
        targetHouseId: target.id,
        targetPlot: target.plotNumber,
        targetX: target.doorWorld.x,
        targetZ: target.doorWorld.z,
        endsAt: performance.now() + 65000,
      };
      onParcelChange?.(true);
      onWaypointChange?.(target.doorWorld.x, target.doorWorld.z, true);
      onCloseJobsModal?.();
      onToast?.(t('courierBanner', { plot: target.plotNumber }), 'info');
      onBannerUpdate?.({
        title: t('jobCourierTitle'),
        detail: t('courierBanner', { plot: target.plotNumber }),
        timer: '65s',
      });
    } else if (jobType === 'promoter') {
      const target = resolvedBooths.length
        ? resolvedBooths[Math.floor(Math.random() * resolvedBooths.length)]
        : { id: 0, frontX: 33, frontZ: -6 };
      activeJob = {
        type: 'promoter',
        targetBoothId: target.id,
        targetX: target.frontX,
        targetZ: target.frontZ,
        endsAt: performance.now() + 55000,
      };
      onParcelChange?.(true);
      onWaypointChange?.(target.frontX, target.frontZ, true);
      onCloseJobsModal?.();
      onToast?.(t('promoterBanner', { booth: target.id + 1 }), 'info');
      onBannerUpdate?.({
        title: t('jobPromoterTitle'),
        detail: t('promoterBanner', { booth: target.id + 1 }),
        timer: '55s',
      });
    } else if (jobType === 'crystal') {
      activeJob = {
        type: 'crystal',
        count: 0,
        goal: 5,
        endsAt: performance.now() + 75000,
      };
      onWaypointChange?.(10, -50, true);
      onCloseJobsModal?.();
      onToast?.(t('crystalBanner', { count: 0 }), 'info');
      onBannerUpdate?.({
        title: t('jobCrystalTitle'),
        detail: t('crystalBanner', { count: 0 }),
        timer: '75s',
      });
    }
  };

  const handleCrystalCollected = () => {
    if (!activeJob || activeJob.type !== 'crystal') return false;
    activeJob.count = Math.min(activeJob.goal, activeJob.count + 1);
    onSfx?.('crystal');
    onToast?.(t('crystalCollectedToast', { count: activeJob.count }), 'info');
    return true;
  };

  const handleRefineryInteract = () => {
    if (!activeJob || activeJob.type !== 'crystal') return false;
    if (activeJob.count < activeJob.goal) {
      onToast?.(t('crystalNeedMore', { count: activeJob.count }), 'warning');
      return true;
    }
    completeJob(60);
    return true;
  };

  const handleHouseDoorCourierCheck = (houseId) => {
    if (!activeJob || activeJob.type !== 'courier') return false;
    if (activeJob.targetHouseId === houseId) {
      completeJob(55);
      return true;
    }
    return false;
  };

  const handleBoothPromoterCheck = (boothId) => {
    if (!activeJob || activeJob.type !== 'promoter') return false;
    if (activeJob.targetBoothId === boothId) {
      completeJob(52);
      return true;
    }
    return false;
  };

  const tickWorldJobs = () => {
    if (!activeJob) return;
    if (activeJob.type === 'courier' || activeJob.type === 'crystal' || activeJob.type === 'promoter') {
      const left = Math.max(0, Math.ceil((activeJob.endsAt - performance.now()) / 1000));
      if (left <= 0) {
        failJob();
        return;
      }
      const title =
        activeJob.type === 'courier'
          ? t('jobCourierTitle')
          : activeJob.type === 'promoter'
            ? t('jobPromoterTitle')
            : t('jobCrystalTitle');
      const detail =
        activeJob.type === 'courier'
          ? t('courierBanner', { plot: activeJob.targetPlot })
          : activeJob.type === 'promoter'
            ? t('promoterBanner', { booth: activeJob.targetBoothId + 1 })
            : t('crystalBanner', { count: activeJob.count });
      onBannerUpdate?.({
        title,
        detail,
        timer: `${left}s`,
      });
    }
  };

  return {
    renderJobsUI,
    startJob,
    cancelJob: clearWorldJobState,
    getActiveJob: () => activeJob,
    handleCrystalCollected,
    handleRefineryInteract,
    handleHouseDoorCourierCheck,
    handleBoothPromoterCheck,
    tickWorldJobs,
  };
}

// ==========================================================
// AMUSEMENT PARK ARCADE (4 Interactive Carnival Mini-Games)
// ==========================================================
export function createArcadeController({ lifeState, t, onStatsChanged, onToast, onSfx }) {
  let gameTimer = null;
  let wheelCooldownUntil = 0;

  const stopArcadeTimers = () => {
    if (gameTimer) {
      clearInterval(gameTimer);
      gameTimer = null;
    }
  };

  const awardCoins = (coins) => {
    if (coins <= 0) return;
    lifeState.wallet += coins;
    saveLifeState(lifeState);
    onStatsChanged?.();
    onSfx?.('coin');
    onToast?.(t('arcadeWonToast', { coins }), 'success');
  };

  const renderArcadeMenu = (container) => {
    stopArcadeTimers();
    container.textContent = '';

    const sub = document.createElement('p');
    sub.className = 'modal-subtitle';
    sub.textContent = t('arcadeSub');
    container.appendChild(sub);

    const grid = document.createElement('div');
    grid.className = 'shop-grid';

    const games = [
      { id: 'balloon', title: t('gameBalloonTitle'), desc: t('gameBalloonDesc'), icon: '🎈' },
      { id: 'memory', title: t('gameMemoryTitle'), desc: t('gameMemoryDesc'), icon: '✨' },
      { id: 'catcher', title: t('gameCatcherTitle'), desc: t('gameCatcherDesc'), icon: '⭐' },
      { id: 'wheel', title: t('gameWheelTitle'), desc: t('gameWheelDesc'), icon: '🎡' },
    ];

    games.forEach((g) => {
      const card = document.createElement('div');
      card.className = 'shop-card';
      const head = document.createElement('div');
      head.className = 'shop-card-top';
      const h3 = document.createElement('h3');
      h3.className = 'shop-card-title';
      h3.textContent = `${g.icon} ${g.title}`;
      head.appendChild(h3);

      const desc = document.createElement('p');
      desc.className = 'shop-card-desc';
      desc.textContent = g.desc;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary btn-sm';
      btn.textContent = t('playNow');
      btn.addEventListener('click', () => startArcadeGame(g.id, container));

      card.append(head, desc, btn);
      grid.appendChild(card);
    });

    container.appendChild(grid);
  };

  const startArcadeGame = (gameId, container) => {
    stopArcadeTimers();
    container.textContent = '';

    const wrap = document.createElement('div');
    wrap.className = 'minigame-box';

    const head = document.createElement('div');
    head.className = 'minigame-head';
    const infoLeft = document.createElement('strong');
    const infoRight = document.createElement('span');
    infoRight.className = 'job-timer tabular-nums';
    head.append(infoLeft, infoRight);
    wrap.appendChild(head);

    if (gameId === 'balloon') {
      let score = 0;
      const endsAt = performance.now() + 18000;
      infoLeft.textContent = `${t('arcadeScoreLabel')} 0`;

      const board = document.createElement('div');
      board.className = 'arcade-board';
      const target = document.createElement('button');
      target.type = 'button';
      target.className = 'arcade-target';
      target.textContent = '🎈';
      const moveTarget = () => {
        target.style.left = `${14 + Math.random() * 72}%`;
        target.style.top = `${16 + Math.random() * 68}%`;
      };
      moveTarget();
      target.addEventListener('click', () => {
        score += 3;
        infoLeft.textContent = `${t('arcadeScoreLabel')} ${score}`;
        onSfx?.('click');
        moveTarget();
      });
      board.appendChild(target);
      wrap.appendChild(board);

      gameTimer = setInterval(() => {
        const left = Math.max(0, Math.ceil((endsAt - performance.now()) / 1000));
        infoRight.textContent = `${left}s`;
        if (left <= 0) {
          stopArcadeTimers();
          awardCoins(Math.max(10, score));
          renderArcadeMenu(container);
        }
      }, 200);
    } else if (gameId === 'catcher') {
      let score = 0;
      const endsAt = performance.now() + 18000;
      infoLeft.textContent = `${t('arcadeScoreLabel')} 0`;

      const board = document.createElement('div');
      board.className = 'arcade-board';
      const star = document.createElement('button');
      star.type = 'button';
      star.className = 'arcade-target';
      star.textContent = '⭐';
      let starY = 12;
      let starX = 20 + Math.random() * 60;
      const resetStar = () => {
        starY = 10;
        starX = 14 + Math.random() * 72;
      };
      star.addEventListener('click', () => {
        score += 4;
        infoLeft.textContent = `${t('arcadeScoreLabel')} ${score}`;
        onSfx?.('crystal');
        resetStar();
      });
      board.appendChild(star);
      wrap.appendChild(board);

      gameTimer = setInterval(() => {
        starY += 2.3;
        if (starY > 92) resetStar();
        star.style.left = `${starX}%`;
        star.style.top = `${starY}%`;
        const left = Math.max(0, Math.ceil((endsAt - performance.now()) / 1000));
        infoRight.textContent = `${left}s`;
        if (left <= 0) {
          stopArcadeTimers();
          awardCoins(Math.max(10, score));
          renderArcadeMenu(container);
        }
      }, 40);
    } else if (gameId === 'memory') {
      const padColors = ['#e76f51', '#3d96e3', '#4cd480', '#f2b44b'];
      const pads = [];
      let round = 1;
      let seq = [];
      let playerStep = 0;
      let locking = true;

      infoLeft.textContent = t('memoryWatch');
      infoRight.textContent = `${t('memoryRound')} 1/3`;

      const grid = document.createElement('div');
      grid.className = 'memory-grid';

      const flashPad = (idx) => {
        pads[idx].classList.add('is-lit');
        onSfx?.('click');
        setTimeout(() => pads[idx].classList.remove('is-lit'), 320);
      };

      const startRound = () => {
        locking = true;
        playerStep = 0;
        seq.push(Math.floor(Math.random() * 4));
        infoLeft.textContent = t('memoryWatch');
        infoRight.textContent = `${t('memoryRound')} ${round}/3`;
        seq.forEach((pIdx, stepIdx) => {
          setTimeout(() => {
            flashPad(pIdx);
            if (stepIdx === seq.length - 1) {
              setTimeout(() => {
                locking = false;
                infoLeft.textContent = t('memoryYourTurn');
              }, 400);
            }
          }, 520 * (stepIdx + 1));
        });
      };

      for (let i = 0; i < 4; i++) {
        const pad = document.createElement('button');
        pad.type = 'button';
        pad.className = 'memory-pad';
        pad.style.backgroundColor = padColors[i];
        pad.textContent = String(i + 1);
        pad.addEventListener('click', () => {
          if (locking) return;
          flashPad(i);
          if (seq[playerStep] === i) {
            playerStep++;
            if (playerStep >= seq.length) {
              if (round >= 3) {
                awardCoins(55);
                renderArcadeMenu(container);
              } else {
                round++;
                setTimeout(startRound, 500);
              }
            }
          } else {
            onSfx?.('error');
            onToast?.(t('jobFailedToast'), 'warning');
            renderArcadeMenu(container);
          }
        });
        pads.push(pad);
        grid.appendChild(pad);
      }
      wrap.appendChild(grid);
      setTimeout(startRound, 300);
    } else if (gameId === 'wheel') {
      infoLeft.textContent = t('gameWheelTitle');
      const wheelBox = document.createElement('div');
      wheelBox.className = 'wheel-box';
      const disc = document.createElement('div');
      disc.className = 'wheel-disc';
      const center = document.createElement('div');
      center.className = 'wheel-center';
      center.textContent = '★';
      disc.appendChild(center);

      const spinBtn = document.createElement('button');
      spinBtn.type = 'button';
      spinBtn.className = 'btn btn-primary';
      spinBtn.textContent = t('spinWheelBtn');

      let spinning = false;
      const prizes = [15, 25, 40, 60, 20, 80];
      spinBtn.addEventListener('click', () => {
        if (spinning || performance.now() < wheelCooldownUntil) return;
        spinning = true;
        spinBtn.disabled = true;
        spinBtn.textContent = t('wheelSpinning');
        const idx = Math.floor(Math.random() * prizes.length);
        const targetDeg = 1080 + idx * 60 + 25;
        disc.style.transform = `rotate(${targetDeg}deg)`;
        setTimeout(() => {
          spinning = false;
          wheelCooldownUntil = performance.now() + 12000;
          awardCoins(prizes[idx]);
          renderArcadeMenu(container);
        }, 2300);
      });

      wheelBox.append(disc, spinBtn);
      wrap.appendChild(wheelBox);
    }

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'btn btn-ghost btn-sm';
    backBtn.textContent = t('cancelJob');
    backBtn.addEventListener('click', () => renderArcadeMenu(container));
    wrap.appendChild(backBtn);

    container.appendChild(wrap);
  };

  return {
    renderArcadeMenu,
    startArcadeGame,
    stopArcadeTimers,
  };
}
