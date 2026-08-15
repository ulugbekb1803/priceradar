// ============================================================================
// lib/data.js — mock-слой данных PriceRadar.
//
// Всё обращение к «каталогу» в приложении идёт только через функции этого
// файла (getAllProducts / getProductById / getCategories / getShops).
// Чтобы подключить реальный backend — замените тела функций на fetch к API
// или к вашей БД, сохранив сигнатуры и форму возвращаемых объектов.
// ============================================================================

export const CATEGORIES = [
  { id: "smartphones", title: "Смартфоны", icon: "phone", count: 0 },
  { id: "laptops", title: "Ноутбуки", icon: "laptop", count: 0 },
  { id: "headphones", title: "Наушники", icon: "headphones", count: 0 },
  { id: "tvs", title: "Телевизоры", icon: "tv", count: 0 },
  { id: "tablets", title: "Планшеты", icon: "tablet", count: 0 },
  { id: "watches", title: "Умные часы", icon: "watch", count: 0 },
  { id: "appliances", title: "Бытовая техника", icon: "appliance", count: 0 },
  { id: "cameras", title: "Фотоаппараты", icon: "camera", count: 0 },
];

export const SHOPS = [
  { id: "techhub", name: "TechHub", rating: 4.8, color: "#00e6a8" },
  { id: "electromall", name: "ElectroMall", rating: 4.6, color: "#3aa8ff" },
  { id: "gadgetpro", name: "GadgetPro", rating: 4.4, color: "#ffb020" },
  { id: "nextshop", name: "NextShop", rating: 4.7, color: "#c792ff" },
  { id: "megatech", name: "MegaTech", rating: 4.3, color: "#ff8a65" },
  { id: "smartbazaar", name: "SmartBazaar", rating: 4.5, color: "#5ce1c9" },
];

// --- deterministic PRNG (mulberry32) so server/client render identically ---
function mulberry32(seed) {
  let a = seed;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashSeed(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return h;
}

const CATALOG = {
  smartphones: {
    brands: ["Nova", "Orbit", "Kaira", "Vantis", "Zenlyn"],
    models: ["X12", "Pulse 5", "Air S", "Prime 9", "Neo 3", "Edge Max", "Lite 2", "Ultra 7"],
    min: 1_800_000, max: 24_000_000,
    specKeys: () => ({
      "Экран": pick(["6.1″ OLED 120Hz", "6.5″ AMOLED 90Hz", "6.7″ LTPO 120Hz", "6.4″ IPS 60Hz"]),
      "Память": pick(["128 ГБ", "256 ГБ", "512 ГБ"]),
      "ОЗУ": pick(["6 ГБ", "8 ГБ", "12 ГБ"]),
      "Камера": pick(["48 Мп, тройная", "50 Мп, двойная", "108 Мп, тройная"]),
      "Батарея": pick(["4500 мАч", "5000 мАч", "5500 мАч"]),
      "Процессор": pick(["Snapdragon 7 Gen", "Dimensity 8200", "Exynos 1380", "Tensor G3"]),
    }),
  },
  laptops: {
    brands: ["Orbit", "Kaira", "Vantis", "Northline", "Aeron"],
    models: ["Book 14", "Slim 13", "Pro X", "Studio 15", "Air 16", "Zero G", "Flex 2-in-1"],
    min: 4_200_000, max: 34_000_000,
    specKeys: () => ({
      "Экран": pick(["13.3″ IPS FHD", "14″ OLED 2.8K", "15.6″ IPS QHD", "16″ Mini-LED"]),
      "Процессор": pick(["Core i5-13", "Core i7-13", "Ryzen 7 7840", "Ryzen 5 7640"]),
      "ОЗУ": pick(["8 ГБ", "16 ГБ", "32 ГБ"]),
      "SSD": pick(["256 ГБ", "512 ГБ", "1 ТБ"]),
      "Видеокарта": pick(["Intel Iris Xe", "RTX 3050", "RTX 4060", "Radeon 780M"]),
      "Вес": pick(["1.2 кг", "1.4 кг", "1.8 кг"]),
    }),
  },
  headphones: {
    brands: ["Kaira", "Zenlyn", "Northline", "Aeron", "Vantis"],
    models: ["Buds Pro", "Wave 2", "Air Sound", "Bass X", "Studio ANC", "Clip Mini"],
    min: 190_000, max: 4_200_000,
    specKeys: () => ({
      "Тип": pick(["Вкладыши TWS", "Полноразмерные", "Накладные"]),
      "Шумоподавление": pick(["Активное (ANC)", "Пассивное", "Гибридное ANC"]),
      "Автономность": pick(["6 ч (+24 ч кейс)", "30 ч", "45 ч"]),
      "Bluetooth": pick(["5.2", "5.3", "5.0"]),
      "Защита": pick(["IPX4", "IPX5", "нет"]),
    }),
  },
  tvs: {
    brands: ["Orbit", "Northline", "Vantis", "Kaira"],
    models: ["Vision 43", "Vision 55", "Vision 65", "Ultra 50", "Pro 75"],
    min: 2_400_000, max: 26_000_000,
    specKeys: () => ({
      "Диагональ": pick(["43″", "50″", "55″", "65″", "75″"]),
      "Разрешение": pick(["4K UHD", "QLED 4K", "8K"]),
      "Частота": pick(["60 Гц", "120 Гц"]),
      "Smart TV": pick(["Android TV", "Tizen", "WebOS"]),
      "HDR": pick(["HDR10", "Dolby Vision", "HDR10+"]),
    }),
  },
  tablets: {
    brands: ["Nova", "Orbit", "Zenlyn"],
    models: ["Tab S", "Pad Air", "Slate 11", "Note X", "Tab Lite"],
    min: 1_600_000, max: 15_500_000,
    specKeys: () => ({
      "Экран": pick(["10.4″ IPS", "11″ LCD 120Hz", "12.9″ OLED"]),
      "Память": pick(["64 ГБ", "128 ГБ", "256 ГБ"]),
      "ОЗУ": pick(["4 ГБ", "6 ГБ", "8 ГБ"]),
      "Стилус": pick(["в комплекте", "продаётся отдельно", "не поддерживается"]),
      "Батарея": pick(["7000 мАч", "8000 мАч", "10000 мАч"]),
    }),
  },
  watches: {
    brands: ["Kaira", "Vantis", "Zenlyn", "Aeron"],
    models: ["Fit 2", "Watch S", "Active Pro", "Pulse Band", "Loop 3"],
    min: 480_000, max: 7_800_000,
    specKeys: () => ({
      "Экран": pick(["1.4″ AMOLED", "1.9″ AMOLED", "1.1″ OLED"]),
      "Автономность": pick(["5 дней", "7 дней", "14 дней"]),
      "Датчики": pick(["Пульс, SpO2, GPS", "Пульс, SpO2", "Пульс, GPS, ЭКГ"]),
      "Защита": pick(["5 ATM", "IP68"]),
      "ОС": pick(["Wear OS", "Собственная ОС"]),
    }),
  },
  appliances: {
    brands: ["Northline", "Orbit", "MegaHome", "Vantis"],
    models: ["Cool 300", "Wash Pro", "AirFry X", "Clean Bot", "Chef Mix"],
    min: 950_000, max: 21_000_000,
    specKeys: () => ({
      "Тип": pick(["Холодильник", "Стиральная машина", "Пылесос", "Кондиционер", "Микроволновка"]),
      "Класс энергоэфф.": pick(["A++", "A+", "A"]),
      "Объём/мощность": pick(["8 кг", "1500 Вт", "45 л", "12 куб.футов"]),
      "Управление": pick(["Электронное", "Смарт (Wi-Fi)", "Механическое"]),
      "Гарантия": pick(["1 год", "2 года", "3 года"]),
    }),
  },
  cameras: {
    brands: ["Orbit", "Northline", "Aeron"],
    models: ["Shot X", "Mirror 5", "Lens Pro", "Action Cam", "Studio Z"],
    min: 2_100_000, max: 38_000_000,
    specKeys: () => ({
      "Матрица": pick(["24 Мп APS-C", "33 Мп Full-Frame", "20 Мп Micro 4/3"]),
      "Видео": pick(["4K 30fps", "4K 60fps", "6K 30fps"]),
      "Стабилизация": pick(["5-осевая IBIS", "Электронная", "нет"]),
      "Экран": pick(["Поворотный сенсорный", "Фиксированный", "Наклонный"]),
      "Байонет": pick(["E-mount", "RF-mount", "Z-mount"]),
    }),
  },
};

let _rand = mulberry32(1);
function pick(arr) {
  return arr[Math.floor(_rand() * arr.length)];
}
function randInt(min, max) {
  return Math.floor(min + _rand() * (max - min));
}
function round(price) {
  return Math.round(price / 1000) * 1000;
}

const ICON_GLYPH = {
  smartphones: "📱", laptops: "💻", headphones: "🎧", tvs: "📺",
  tablets: "📇", watches: "⌚", appliances: "🧊", cameras: "📷",
};

function productImage(category, seedStr) {
  const s = mulberry32(hashSeed(seedStr));
  const hue1 = Math.floor(s() * 360);
  const hue2 = (hue1 + 40 + Math.floor(s() * 60)) % 360;
  const glyph = ICON_GLYPH[category] || "📦";
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>
    <defs>
      <radialGradient id='g' cx='30%' cy='25%' r='85%'>
        <stop offset='0%' stop-color='hsl(${hue1},70%,22%)'/>
        <stop offset='100%' stop-color='hsl(${hue2},60%,8%)'/>
      </radialGradient>
    </defs>
    <rect width='600' height='600' fill='url(#g)'/>
    <circle cx='300' cy='300' r='210' fill='none' stroke='hsla(${hue1},80%,60%,0.18)' stroke-width='1.5'/>
    <circle cx='300' cy='300' r='150' fill='none' stroke='hsla(${hue1},80%,60%,0.14)' stroke-width='1.5'/>
    <text x='300' y='330' font-size='170' text-anchor='middle' dominant-baseline='middle'>${glyph}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function buildPriceHistory(basePrice, seedStr, points = 24) {
  const s = mulberry32(hashSeed(seedStr + "hist"));
  const history = [];
  let price = basePrice * (1 + 0.14 + s() * 0.1); // started higher ~4 months ago
  const now = new Date();
  for (let i = points - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i * 5);
    const drift = (s() - 0.62) * 0.045; // slight downward bias over time
    price = Math.max(basePrice * 0.9, price * (1 + drift));
    history.push({ date: date.toISOString().slice(0, 10), price: round(price) });
  }
  history[history.length - 1].price = basePrice;
  return history;
}

function buildOffers(basePrice, seedStr) {
  const s = mulberry32(hashSeed(seedStr + "offers"));
  const shopCount = 3 + Math.floor(s() * 4); // 3..6 магазинов
  const shuffled = [...SHOPS].sort(() => s() - 0.5).slice(0, shopCount);
  const offers = shuffled.map((shop, i) => {
    const variance = i === 0 ? 0 : s() * 0.16; // первый — самый близкий к базовой цене
    const price = round(basePrice * (1 + variance));
    return {
      shop: shop.name,
      shopId: shop.id,
      color: shop.color,
      rating: shop.rating,
      price,
      delivery: pick(["Бесплатная доставка", "Доставка 25 000 сум", "Самовывоз сегодня", "Доставка завтра"]),
      inStock: s() > 0.08,
    };
  });
  offers.sort((a, b) => a.price - b.price);
  return offers;
}

function generateProducts() {
  _rand = mulberry32(42);
  const products = [];
  let id = 1;
  for (const [category, cfg] of Object.entries(CATALOG)) {
    const perCategory = 9;
    for (let i = 0; i < perCategory; i++) {
      const brand = pick(cfg.brands);
      const model = pick(cfg.models);
      const name = `${brand} ${model}`;
      const seedStr = `${category}-${id}-${name}`;
      const basePrice = round(randInt(cfg.min, cfg.max));
      const specs = cfg.specKeys();
      const discountRoll = _rand();
      const hasDiscount = discountRoll > 0.55;
      const originalPrice = hasDiscount ? round(basePrice * (1 + 0.08 + _rand() * 0.22)) : null;
      const rating = Math.round((3.6 + _rand() * 1.4) * 10) / 10;
      const reviews = randInt(6, 480);

      products.push({
        id: String(id),
        name,
        brand,
        category,
        rating,
        reviews,
        specs,
        image: productImage(category, seedStr),
        offers: buildOffers(basePrice, seedStr),
        priceHistory: buildPriceHistory(basePrice, seedStr),
        originalPrice,
        isNew: _rand() > 0.82,
      });
      id++;
    }
  }
  return products;
}

const ALL_PRODUCTS = generateProducts();

// Заполняем счётчики категорий
CATEGORIES.forEach((c) => {
  c.count = ALL_PRODUCTS.filter((p) => p.category === c.id).length;
});

function withComputed(p) {
  const bestOffer = p.offers.filter((o) => o.inStock).sort((a, b) => a.price - b.price)[0] || p.offers[0];
  const bestPrice = bestOffer.price;
  const worstPrice = Math.max(...p.offers.map((o) => o.price));
  const discountPct = p.originalPrice ? Math.round(100 - (bestPrice / p.originalPrice) * 100) : 0;
  const history = p.priceHistory;
  const histMin = Math.min(...history.map((h) => h.price));
  const histAvg = Math.round(history.reduce((a, h) => a + h.price, 0) / history.length);
  let verdict = "neutral";
  if (bestPrice <= histMin * 1.02) verdict = "buy";
  else if (bestPrice >= histAvg * 1.05) verdict = "wait";
  return { ...p, bestPrice, bestOffer, worstPrice, discountPct, histMin, histAvg, verdict, savings: worstPrice - bestPrice };
}

const COMPUTED = ALL_PRODUCTS.map(withComputed);

// ---------------------------------------------------------------------------
// Public API (заменить на реальные запросы при подключении backend)
// ---------------------------------------------------------------------------

export function getAllProducts() {
  return COMPUTED;
}

export function getProductById(id) {
  return COMPUTED.find((p) => p.id === id) || null;
}

export function getCategories() {
  return CATEGORIES;
}

export function getShops() {
  return SHOPS;
}

export function getTopDeals(limit = 8) {
  return [...COMPUTED]
    .filter((p) => p.discountPct > 0)
    .sort((a, b) => b.discountPct - a.discountPct)
    .slice(0, limit);
}

export function getRelated(product, limit = 4) {
  return COMPUTED.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
}

export function formatSum(n) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " сум";
}
