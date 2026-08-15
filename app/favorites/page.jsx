"use client";

import styles from "./page.module.css";
import ProductCard from "../../components/ProductCard";
import RadarScan from "../../components/RadarScan";
import { getAllProducts } from "../../lib/data";
import { useAuth, useFavorites } from "../../lib/store";

export default function FavoritesPage() {
  const { user, hydrated, openAuth } = useAuth();
  const { favorites } = useFavorites();
  const products = getAllProducts().filter((p) => favorites.includes(p.id));

  if (!hydrated) return null;

  if (!user) {
    return (
      <div className="container" style={{ padding: "60px 24px" }}>
        <div className={styles.gate}>
          <RadarScan size={160} blips={[{ angle: 60, r: 0.7, big: true }, { angle: 200, r: 0.5 }]} />
          <h1 className={styles.gateTitle}>Избранное доступно после входа</h1>
          <p className={styles.gateText}>Войдите или создайте профиль, чтобы радар запоминал интересующие вас товары.</p>
          <button className="btnPrimary" onClick={() => openAuth("login", "Войдите, чтобы увидеть избранное")}>Войти в профиль</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "32px 24px 70px" }}>
      <span className="eyebrow">Профиль</span>
      <h1 className={styles.title}>Избранное · {products.length}</h1>

      {products.length ? (
        <div className={styles.grid}>
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div className={styles.empty}>
          <p>Пока пусто. Отмечайте товары ★, чтобы радар держал их на экране.</p>
        </div>
      )}
    </div>
  );
}
