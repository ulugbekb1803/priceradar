// ============================================================================
// lib/aiSearch.js — «AI Smart Search»: разбор запроса на естественном языке.
//
// Это лёгкий rule-based парсер намерения (без внешних вызовов), который
// достаточно надёжно понимает запросы вида:
//   «найди смартфон до 3 млн сум»
//   «ноутбук от 5 до 12 млн»
//   «наушники со скидкой дешевле 500 тысяч»
//   «телевизор Orbit не дороже 8000000»
//
// Результат — структурированный intent, который дальше применяется к
// каталогу (см. applyIntent). В реальной системе intent можно так же
// отправлять в поисковый backend (Elasticsearch/Meilisearch/LLM API).
// ============================================================================

import { CATEGORIES } from "./data";

const CATEGORY_SYNONYMS = {
  smartphones: ["смартфон", "телефон", "айфон", "iphone", "мобильник"],
  laptops: ["ноутбук", "лэптоп", "ноут", "макбук"],
  headphones: ["наушник", "наушники", "гарнитур", "earbuds", "buds"],
  tvs: ["телевизор", "телек", "tv"],
  tablets: ["планшет", "таблет", "ipad"],
  watches: ["часы", "смарт-часы", "смартчасы", "watch"],
  appliances: ["холодильник", "стиральн", "пылесос", "кондиционер", "техника", "микроволнов"],
  cameras: ["фотоаппарат", "камера", "камеру", "зеркалк"],
};

const MULTIPLIERS = [
  { re: /(млн|миллион\w*)/i, mult: 1_000_000 },
  { re: /(тыс|тысяч\w*)/i, mult: 1_000 },
];

function numberFromToken(token, contextMult) {
  const cleaned = token.replace(/\s/g, "").replace(",", ".");
  const val = parseFloat(cleaned);
  if (Number.isNaN(val)) return null;
  return Math.round(val * (contextMult || 1));
}

function detectCategory(text) {
  for (const [catId, words] of Object.entries(CATEGORY_SYNONYMS)) {
    if (words.some((w) => text.includes(w))) return catId;
  }
  return null;
}

function detectBrand(text, brands) {
  return brands.find((b) => text.includes(b.toLowerCase())) || null;
}

/**
 * Разбирает строку запроса и возвращает intent:
 * { category, maxPrice, minPrice, onlyDiscount, brand, rawQuery, keywords }
 */
export function parseSmartQuery(query, knownBrands = []) {
  const text = " " + query.toLowerCase().trim() + " ";

  const category = detectCategory(text);
  const brand = detectBrand(text, knownBrands.map((b) => b.toLowerCase()));
  const onlyDiscount = /скидк|дешевле обычн|акци/i.test(text);

  let minPrice = null;
  let maxPrice = null;

  // "от X до Y"
  const rangeMatch = text.match(/от\s*([\d.,]+)\s*(млн|миллион\w*|тыс|тысяч\w*)?\s*до\s*([\d.,]+)\s*(млн|миллион\w*|тыс|тысяч\w*)?/i);
  if (rangeMatch) {
    const mult1 = MULTIPLIERS.find((m) => m.re.test(rangeMatch[2] || ""))?.mult || 1_000_000;
    const mult2 = MULTIPLIERS.find((m) => m.re.test(rangeMatch[4] || ""))?.mult || mult1;
    minPrice = numberFromToken(rangeMatch[1], mult1);
    maxPrice = numberFromToken(rangeMatch[3], mult2);
  } else {
    // "до X млн/тыс/сум" | "дешевле X" | "не дороже X"
    const maxMatch = text.match(/(?:до|дешевле|не дороже|максимум)\s*([\d.,]+)\s*(млн|миллион\w*|тыс|тысяч\w*)?/i);
    if (maxMatch) {
      const mult = MULTIPLIERS.find((m) => m.re.test(maxMatch[2] || ""))?.mult ||
        (parseFloat(maxMatch[1].replace(",", ".")) < 1000 ? 1_000_000 : 1);
      maxPrice = numberFromToken(maxMatch[1], mult);
    }
    // "от X" / "дороже X"
    const minMatch = text.match(/(?:от|дороже|не дешевле|минимум)\s*([\d.,]+)\s*(млн|миллион\w*|тыс|тысяч\w*)?/i);
    if (minMatch) {
      const mult = MULTIPLIERS.find((m) => m.re.test(minMatch[2] || ""))?.mult ||
        (parseFloat(minMatch[1].replace(",", ".")) < 1000 ? 1_000_000 : 1);
      minPrice = numberFromToken(minMatch[1], mult);
    }
  }

  // Свободные ключевые слова (для обычного текстового поиска по названию)
  const keywords = text
    .replace(/найди|найти|поиск|хочу|нужен|нужна|нужно|купить|цена|цену|за|со скидкой|скидк\w*/gi, " ")
    .replace(/от\s*[\d.,]+\s*(млн|миллион\w*|тыс|тысяч\w*)?\s*до\s*[\d.,]+\s*(млн|миллион\w*|тыс|тысяч\w*)?/gi, " ")
    .replace(/(?:до|дешевле|не дороже|максимум|от|дороже|не дешевле|минимум)\s*[\d.,]+\s*(млн|миллион\w*|тыс|тысяч\w*)?/gi, " ")
    .replace(/сум\w*|uzs/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  return { category, brand, minPrice, maxPrice, onlyDiscount, keywords, rawQuery: query };
}

/** Применяет intent к массиву товаров (уже посчитанных, см. lib/data.js withComputed) */
export function applyIntent(products, intent) {
  let result = products;

  if (intent.category) result = result.filter((p) => p.category === intent.category);
  if (intent.brand) result = result.filter((p) => p.brand.toLowerCase() === intent.brand);
  if (intent.maxPrice) result = result.filter((p) => p.bestPrice <= intent.maxPrice);
  if (intent.minPrice) result = result.filter((p) => p.bestPrice >= intent.minPrice);
  if (intent.onlyDiscount) result = result.filter((p) => p.discountPct > 0);

  if (intent.keywords?.length) {
    result = result.filter((p) => {
      const hay = (p.name + " " + p.brand).toLowerCase();
      return intent.keywords.some((k) => hay.includes(k));
    });
  }

  return result;
}

export function describeIntent(intent) {
  const parts = [];
  const cat = CATEGORIES.find((c) => c.id === intent.category);
  if (cat) parts.push(cat.title.toLowerCase());
  if (intent.brand) parts.push(`бренд «${intent.brand}»`);
  if (intent.minPrice && intent.maxPrice) parts.push(`от ${fmt(intent.minPrice)} до ${fmt(intent.maxPrice)} сум`);
  else if (intent.maxPrice) parts.push(`до ${fmt(intent.maxPrice)} сум`);
  else if (intent.minPrice) parts.push(`от ${fmt(intent.minPrice)} сум`);
  if (intent.onlyDiscount) parts.push("со скидкой");
  return parts.length ? `AI понял запрос: ${parts.join(", ")}` : null;
}

function fmt(n) {
  return new Intl.NumberFormat("ru-RU").format(n);
}
