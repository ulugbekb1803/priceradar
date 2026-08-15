"use client";

import Link from "next/link";
import styles from "./page.module.css";
import { getAllProducts, formatSum } from "../../lib/data";
import { useCompare, useFavorites } from "../../lib/store";

export default function ComparePage() {
  const { compare, toggleCompare, clearCompare } = useCompare();
  const { isFavorite, toggleFavorite } = useFavorites();
  const products = getAllProducts().filter((p) => compare.includes(p.id));

  if (!products.length) {
    return (
      <div className="container" style={{ padding: "70px 24px", textAlign: "center" }}>
        <h1 className={styles.emptyTitle}>Список сравнения пуст 📡</h1>
        <p className={styles.emptyText}>Добавьте до 4 товаров кнопкой «Сравнить» в каталоге — радар сопоставит характеристики и цены.</p>
        <Link href="/catalog" className="btnPrimary">Перейти в каталог</Link>
      </div>
    );
  }

  const allSpecKeys = [...new Set(products.flatMap((p) => Object.keys(p.specs)))];
  const minPrice = Math.min(...products.map((p) => p.bestPrice));

  return (
    <div className="container" style={{ padding: "32px 24px 70px" }}>
      <div className={styles.head}>
        <div>
          <span className="eyebrow">Сравнение</span>
          <h1 className={styles.title}>Сравнение товаров · {products.length}</h1>
        </div>
        <button className="btnGhost" onClick={clearCompare}>Очистить всё</button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.rowLabelCol}></th>
              {products.map((p) => (
                <th key={p.id} className={styles.productCol}>
                  <button className={styles.removeBtn} onClick={() => toggleCompare(p.id)} aria-label="Убрать из сравнения">✕</button>
                  <Link href={`/product/${p.id}`}>
                    <img src={p.image} alt={p.name} className={styles.thumb} />
                  </Link>
                  <Link href={`/product/${p.id}`} className={styles.productName}>{p.name}</Link>
                  <button
                    className={styles.favIcon}
                    onClick={() => toggleFavorite(p.id)}
                    aria-pressed={isFavorite(p.id)}
                  >
                    {isFavorite(p.id) ? "★ В избранном" : "☆ В избранное"}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className={styles.priceRow}>
              <td className={styles.rowLabel}>Лучшая цена</td>
              {products.map((p) => (
                <td key={p.id} className={styles.priceCell}>
                  <span className={p.bestPrice === minPrice ? styles.priceWin : styles.price}>{formatSum(p.bestPrice)}</span>
                  {p.bestPrice === minPrice && <span className="badgeBest" style={{ marginTop: 6 }}>Выгоднее всех</span>}
                </td>
              ))}
            </tr>
            <tr>
              <td className={styles.rowLabel}>Рейтинг</td>
              {products.map((p) => <td key={p.id} className={styles.cell}>★ {p.rating} ({p.reviews})</td>)}
            </tr>
            <tr>
              <td className={styles.rowLabel}>Магазинов</td>
              {products.map((p) => <td key={p.id} className={styles.cell}>{p.offers.length}</td>)}
            </tr>
            <tr>
              <td className={styles.rowLabel}>Скидка</td>
              {products.map((p) => <td key={p.id} className={styles.cell}>{p.discountPct > 0 ? `-${p.discountPct}%` : "—"}</td>)}
            </tr>
            {allSpecKeys.map((key) => (
              <tr key={key}>
                <td className={styles.rowLabel}>{key}</td>
                {products.map((p) => <td key={p.id} className={styles.cell}>{p.specs[key] || "—"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
