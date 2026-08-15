"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import styles from "./page.module.css";
import ProductCard from "../../../components/ProductCard";
import { getProductById, getRelated, formatSum } from "../../../lib/data";
import { useFavorites, useCompare } from "../../../lib/store";

const VERDICTS = {
  buy: {
    label: "Хорошее время для покупки",
    icon: "✅",
    text: "Текущая цена близка к историческому минимуму за последние месяцы. Радар не ожидает скорого снижения.",
    tone: "buy",
  },
  wait: {
    label: "Возможно, стоит подождать",
    icon: "⏳",
    text: "Сейчас цена выше среднего исторического уровня. По динамике возможна скидка в ближайшее время.",
    tone: "wait",
  },
  neutral: {
    label: "Средняя рыночная цена",
    icon: "📊",
    text: "Цена находится в обычном диапазоне колебаний — не самый выгодный, но и не завышенный момент.",
    tone: "neutral",
  },
};

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const product = getProductById(params.id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isCompared, toggleCompare } = useCompare();

  if (!product) {
    return (
      <div className="container" style={{ padding: "80px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, marginBottom: 12 }}>Товар не найден 📡</h1>
        <p style={{ color: "var(--text-dim)", marginBottom: 20 }}>Радар не обнаружил такой сигнал в каталоге.</p>
        <button className="btnPrimary" onClick={() => router.push("/catalog")}>Вернуться в каталог</button>
      </div>
    );
  }

  const related = getRelated(product);
  const verdict = VERDICTS[product.verdict];
  const fav = isFavorite(product.id);
  const cmp = isCompared(product.id);

  return (
    <div className="container" style={{ padding: "28px 24px 70px" }}>
      <nav className={styles.breadcrumbs}>
        <Link href="/">Главная</Link> / <Link href="/catalog">Каталог</Link> / <Link href={`/catalog?category=${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
      </nav>

      <div className={styles.topGrid}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img src={product.image} alt={product.name} />
            {product.discountPct > 0 && <span className={`badgeSale ${styles.discountBadge}`}>-{product.discountPct}%</span>}
          </div>
        </div>

        <div className={styles.info}>
          <span className={styles.brandTag}>{product.brand}</span>
          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <span className={styles.stars}>
              {"★".repeat(Math.round(product.rating))}{"☆".repeat(5 - Math.round(product.rating))}
            </span>
            <span className={styles.ratingValue}>{product.rating}</span>
            <span className={styles.reviewsCount}>{product.reviews} отзывов</span>
          </div>

          <div className={styles.priceCard}>
            <div>
              {product.originalPrice && <span className={styles.oldPrice}>{formatSum(product.originalPrice)}</span>}
              <div className={styles.bigPrice}>{formatSum(product.bestPrice)}</div>
              <span className="badgeBest">Лучшая цена · {product.bestOffer.shop}</span>
            </div>
            {product.savings > 0 && (
              <div className={styles.savingsBox}>
                <span className={styles.savingsValue}>−{formatSum(product.savings)}</span>
                <span className={styles.savingsLabel}>экономия vs самый дорогой магазин</span>
              </div>
            )}
          </div>

          <div className={styles.actionsRow}>
            <a href="#offers" className="btnPrimary">Перейти к предложениям</a>
            <button className={`btnGhost ${fav ? styles.activeGhost : ""}`} onClick={() => toggleFavorite(product.id)}>
              {fav ? "★ В избранном" : "☆ В избранное"}
            </button>
            <button className={`btnGhost ${cmp ? styles.activeGhost : ""}`} onClick={() => toggleCompare(product.id)}>
              {cmp ? "✓ В сравнении" : "+ Сравнить"}
            </button>
          </div>

          <div className={`${styles.verdictBox} ${styles["verdict_" + verdict.tone]}`}>
            <span className={styles.verdictIcon}>{verdict.icon}</span>
            <div>
              <p className={styles.verdictLabel}>AI-вердикт: {verdict.label}</p>
              <p className={styles.verdictText}>{verdict.text}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---------------- SPECS ---------------- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Характеристики</h2>
        <div className={styles.specsGrid}>
          {Object.entries(product.specs).map(([k, v]) => (
            <div key={k} className={styles.specRow}>
              <span className={styles.specKey}>{k}</span>
              <span className={styles.specValue}>{v}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- OFFERS ---------------- */}
      <section id="offers" className={styles.section}>
        <h2 className={styles.sectionTitle}>Сравнение цен по магазинам</h2>
        <div className={styles.offersList}>
          {product.offers.map((o, i) => {
            const isBest = o.price === product.bestPrice && o.inStock;
            return (
              <div key={i} className={`${styles.offerRow} ${isBest ? styles.offerRowBest : ""}`}>
                <div className={styles.offerShop}>
                  <span className={styles.shopDot} style={{ background: o.color }} />
                  <div>
                    <p className={styles.shopName}>{o.shop}</p>
                    <p className={styles.shopMeta}>★ {o.rating} · {o.delivery}</p>
                  </div>
                </div>
                <div className={styles.offerStock}>
                  {o.inStock ? <span className={styles.inStock}>В наличии</span> : <span className={styles.outStock}>Нет в наличии</span>}
                </div>
                <div className={styles.offerPriceCol}>
                  {isBest && <span className="badgeBest">Лучшая цена</span>}
                  <span className={styles.offerPrice}>{formatSum(o.price)}</span>
                </div>
                <button className={styles.goBtn} disabled={!o.inStock}>
                  Перейти в магазин
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- PRICE HISTORY ---------------- */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>История цены</h2>
        <div className={styles.chartCard}>
          <div className={styles.chartLegend}>
            <span><span className={styles.legendDot} /> Минимум радара: {formatSum(product.histMin)}</span>
            <span>Среднее: {formatSum(product.histAvg)}</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={product.priceHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: "#5c6a79", fontSize: 11 }} tickLine={false} axisLine={{ stroke: "rgba(255,255,255,0.08)" }} minTickGap={30} />
              <YAxis tick={{ fill: "#5c6a79", fontSize: 11 }} tickLine={false} axisLine={false} width={70} tickFormatter={(v) => new Intl.NumberFormat("ru-RU", { notation: "compact" }).format(v)} />
              <Tooltip
                contentStyle={{ background: "#10151d", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, fontSize: 12 }}
                labelStyle={{ color: "#93a1b0" }}
                formatter={(v) => [formatSum(v), "Цена"]}
              />
              <Line type="monotone" dataKey="price" stroke="#00e6a8" strokeWidth={2.4} dot={false} activeDot={{ r: 5, fill: "#00e6a8" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ---------------- RELATED ---------------- */}
      {related.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Похожие товары</h2>
          <div className={styles.relatedGrid}>
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
