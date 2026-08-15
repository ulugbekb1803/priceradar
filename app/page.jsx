"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import RadarScan from "../components/RadarScan";
import CategoryIcon from "../components/CategoryIcon";
import ProductCard from "../components/ProductCard";
import { getCategories, getTopDeals, getAllProducts } from "../lib/data";
import { parseSmartQuery, describeIntent } from "../lib/aiSearch";

const EXAMPLES = [
  "смартфон до 3 млн сум",
  "ноутбук от 8 до 15 млн",
  "наушники со скидкой",
  "телевизор Orbit не дороже 10 млн",
];

export default function Home() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const categories = getCategories();
  const deals = getTopDeals(8);
  const allProducts = getAllProducts();
  const totalShops = 6;
  const totalScanned = allProducts.reduce((sum, p) => sum + p.offers.length, 0);

  function runSearch(q) {
    const value = q ?? query;
    if (!value.trim()) return;
    router.push(`/catalog?q=${encodeURIComponent(value)}&ai=1`);
  }

  const intent = query.trim() ? parseSmartQuery(query, []) : null;
  const preview = intent ? describeIntent(intent) : null;

  return (
    <div className={styles.page}>
      {/* ---------------- HERO ---------------- */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <span className="eyebrow">
              <span className={styles.eyebrowDot} />
              AI-РАДАР РЫНКА · {totalScanned}+ ПРЕДЛОЖЕНИЙ В {totalShops} МАГАЗИНАХ
            </span>
            <h1 className={styles.heroTitle}>
              Радар находит<br />
              <span className={styles.heroAccent}>лучшую цену</span> за вас
            </h1>
            <p className={styles.heroSubtitle}>
              PriceRadar непрерывно сканирует магазины и сравнивает цены на технику.
              Просто опишите, что ищете — своими словами.
            </p>

            <form
              className={styles.heroSearch}
              onSubmit={(e) => { e.preventDefault(); runSearch(); }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={styles.heroSearchIcon}>
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Например: «смартфон до 3 млн сум»"
                className={styles.heroSearchInput}
              />
              <button type="submit" className="btnPrimary">
                Сканировать рынок
              </button>
            </form>

            {preview && <p className={styles.aiPreview}>🛰 {preview}</p>}

            <div className={styles.examples}>
              {EXAMPLES.map((ex) => (
                <button key={ex} className={styles.exampleChip} onClick={() => { setQuery(ex); runSearch(ex); }}>
                  {ex}
                </button>
              ))}
            </div>

            <div className={styles.heroStats}>
              <Stat value={`${allProducts.length}+`} label="Товаров отслеживается" />
              <Stat value={`${totalShops}`} label="Магазинов-партнёров" />
              <Stat value="24/7" label="Радар сканирует цены" />
            </div>
          </div>

          <div className={styles.heroVisual}>
            <RadarScan size={440} />
            <div className={styles.heroVisualCaption}>
              <span className={styles.liveDot} />
              Сканирование в реальном времени
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHeading eyebrow="Каталог" title="Категории" subtitle="Выберите направление поиска" />
        <div className={styles.categoryGrid}>
          {categories.map((c) => (
            <Link key={c.id} href={`/catalog?category=${c.id}`} className={styles.categoryCard}>
              <CategoryIcon id={c.icon} size={26} className={styles.categoryIcon} />
              <span className={styles.categoryTitle}>{c.title}</span>
              <span className={styles.categoryCount}>{c.count} товаров</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- TOP DEALS ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHeading
          eyebrow="Обнаружено радаром"
          title="Лучшие предложения дня"
          subtitle="Максимальная разница между ценой в разных магазинах"
          action={<Link href="/catalog" className="btnGhost">Весь каталог →</Link>}
        />
        <div className={styles.dealsGrid}>
          {deals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className={`container ${styles.section}`}>
        <SectionHeading eyebrow="Как это работает" title="Три шага до лучшей цены" />
        <div className={styles.steps}>
          <Step n="01" title="Сканируем магазины" text="Радар опрашивает витрины партнёров и собирает актуальные цены на каждый товар." />
          <Step n="02" title="Сравниваем и анализируем" text="AI сопоставляет цены, скидки и историю, чтобы понять — сейчас выгодно покупать или лучше подождать." />
          <Step n="03" title="Показываем лучшее" text="Вы видите единую карточку товара с самой низкой ценой и вердиктом «стоит ли покупать»." />
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className={`container ${styles.section}`}>
        <div className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaTitle}>Начните отслеживать цены</h2>
            <p className={styles.ctaText}>Создайте профиль, чтобы сохранять избранное и получать AI-вердикт по каждому товару.</p>
          </div>
          <Link href="/catalog" className="btnPrimary">Открыть каталог</Link>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

function SectionHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className={styles.sectionHeading}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className={styles.sectionTitle}>{title}</h2>
        {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Step({ n, title, text }) {
  return (
    <div className={styles.step}>
      <span className={styles.stepNum}>{n}</span>
      <h3 className={styles.stepTitle}>{title}</h3>
      <p className={styles.stepText}>{text}</p>
    </div>
  );
}
