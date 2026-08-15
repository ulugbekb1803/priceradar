"use client";

import Link from "next/link";
import styles from "./ProductCard.module.css";
import { formatSum } from "../lib/data";
import { useFavorites, useCompare } from "../lib/store";

export default function ProductCard({ product }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isCompared, toggleCompare } = useCompare();
  const fav = isFavorite(product.id);
  const cmp = isCompared(product.id);

  return (
    <div className={styles.card}>
      <Link href={`/product/${product.id}`} className={styles.imageLink}>
        <div className={styles.imageWrap}>
          <img src={product.image} alt={product.name} loading="lazy" className={styles.image} />
          {product.discountPct > 0 && <span className={`badgeSale ${styles.saleTag}`}>-{product.discountPct}%</span>}
          {product.isNew && <span className={styles.newTag}>NEW</span>}
        </div>
      </Link>

      <button
        className={`${styles.favBtn} ${fav ? styles.favBtnActive : ""}`}
        onClick={() => toggleFavorite(product.id)}
        aria-label={fav ? "Убрать из избранного" : "Добавить в избранное"}
        aria-pressed={fav}
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill={fav ? "currentColor" : "none"}>
          <path d="M12 21s-7.5-4.6-10-9.1C.6 8.3 2.3 4.8 5.9 4.2c2-.3 3.9.6 5.1 2.3 1.2-1.7 3.1-2.6 5.1-2.3 3.6.6 5.3 4.1 3.9 7.7C19.5 16.4 12 21 12 21z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      </button>

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.brand}>{product.brand}</span>
          <span className={styles.rating}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--alert)"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7L18.2 21 12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6L12 2z" /></svg>
            {product.rating}
            <span className={styles.reviews}>({product.reviews})</span>
          </span>
        </div>

        <Link href={`/product/${product.id}`} className={styles.name}>{product.name}</Link>

        <div className={styles.priceRow}>
          <div className={styles.priceBlock}>
            {product.originalPrice && <span className={styles.oldPrice}>{formatSum(product.originalPrice)}</span>}
            <span className={styles.price}>{formatSum(product.bestPrice)}</span>
          </div>
          <span className="badgeBest">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.5" /><circle cx="12" cy="12" r="2.5" fill="currentColor" /></svg>
            Лучшая цена
          </span>
        </div>

        <div className={styles.footerRow}>
          <span className={styles.shopsCount}>{product.offers.length} магазина(ов)</span>
          <button
            className={`${styles.cmpBtn} ${cmp ? styles.cmpBtnActive : ""}`}
            onClick={() => toggleCompare(product.id)}
          >
            {cmp ? "В сравнении ✓" : "Сравнить"}
          </button>
        </div>
      </div>
    </div>
  );
}
