"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styles from "./page.module.css";
import ProductCard from "../../components/ProductCard";
import CategoryIcon from "../../components/CategoryIcon";
import { getAllProducts, getCategories } from "../../lib/data";
import { parseSmartQuery, applyIntent, describeIntent } from "../../lib/aiSearch";

const SORTS = [
  { id: "relevance", label: "По релевантности" },
  { id: "price_asc", label: "Сначала дешевле" },
  { id: "price_desc", label: "Сначала дороже" },
  { id: "discount", label: "По размеру скидки" },
  { id: "rating", label: "По рейтингу" },
];

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: "60px 24px" }}>Загрузка каталога…</div>}>
      <CatalogContent />
    </Suspense>
  );
}

function CatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const products = getAllProducts();
  const categories = getCategories();
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), [products]);

  const qParam = searchParams.get("q") || "";
  const isAi = searchParams.get("ai") === "1";
  const categoryParam = searchParams.get("category") || "";

  const [searchInput, setSearchInput] = useState(qParam);
  const [category, setCategory] = useState(categoryParam);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sort, setSort] = useState("relevance");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const intent = useMemo(() => {
    if (!qParam) return null;
    return parseSmartQuery(qParam, brands);
  }, [qParam, brands]);

  // Первичная инициализация фильтров из AI intent
  useEffect(() => {
    if (intent) {
      if (intent.category) setCategory(intent.category);
      if (intent.maxPrice) setMaxPrice(String(intent.maxPrice));
      if (intent.minPrice) setMinPrice(String(intent.minPrice));
      if (intent.onlyDiscount) setOnlyDiscount(true);
    }
    if (categoryParam) setCategory(categoryParam);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qParam, categoryParam]);

  const filtered = useMemo(() => {
    let list = products;

    if (intent) {
      list = applyIntent(list, { ...intent, category: category || intent.category, onlyDiscount: onlyDiscount || intent.onlyDiscount });
    } else if (searchInput.trim()) {
      const kw = searchInput.trim().toLowerCase();
      list = list.filter((p) => (p.name + " " + p.brand).toLowerCase().includes(kw));
    }

    if (category) list = list.filter((p) => p.category === category);
    if (selectedBrands.length) list = list.filter((p) => selectedBrands.includes(p.brand));
    if (minPrice) list = list.filter((p) => p.bestPrice >= Number(minPrice));
    if (maxPrice) list = list.filter((p) => p.bestPrice <= Number(maxPrice));
    if (minRating) list = list.filter((p) => p.rating >= minRating);
    if (onlyDiscount) list = list.filter((p) => p.discountPct > 0);

    const sorted = [...list];
    if (sort === "price_asc") sorted.sort((a, b) => a.bestPrice - b.bestPrice);
    else if (sort === "price_desc") sorted.sort((a, b) => b.bestPrice - a.bestPrice);
    else if (sort === "discount") sorted.sort((a, b) => b.discountPct - a.discountPct);
    else if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);

    return sorted;
  }, [products, intent, searchInput, category, selectedBrands, minPrice, maxPrice, minRating, onlyDiscount, sort]);

  function submitSearch(e) {
    e.preventDefault();
    router.push(searchInput.trim() ? `/catalog?q=${encodeURIComponent(searchInput.trim())}` : "/catalog");
  }

  function toggleBrand(b) {
    setSelectedBrands((prev) => prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]);
  }

  function resetFilters() {
    setCategory(""); setSelectedBrands([]); setMinPrice(""); setMaxPrice("");
    setMinRating(0); setOnlyDiscount(false); setSort("relevance");
    router.push("/catalog");
  }

  const intentDescription = intent ? describeIntent({ ...intent, category: category || intent.category, onlyDiscount: onlyDiscount || intent.onlyDiscount }) : null;

  return (
    <div className="container" style={{ padding: "32px 24px 60px" }}>
      <div className={styles.topBar}>
        <div>
          <span className="eyebrow">
            {isAi ? "🛰 AI Smart Search" : "Каталог"}
          </span>
          <h1 className={styles.title}>Каталог товаров</h1>
        </div>
        <form className={styles.searchForm} onSubmit={submitSearch}>
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Поиск или AI-запрос: «наушники до 500 тыс»"
          />
          <button type="submit" className="btnPrimary">Найти</button>
        </form>
      </div>

      {intentDescription && (
        <div className={styles.aiBanner}>
          <span className={styles.aiBannerIcon}>🛰</span>
          <span>{intentDescription}</span>
          <span className={styles.aiBannerCount}>{filtered.length} результатов</span>
        </div>
      )}

      <button className={styles.filtersToggle} onClick={() => setFiltersOpen((v) => !v)}>
        {filtersOpen ? "Скрыть фильтры" : "Показать фильтры"}
      </button>

      <div className={styles.layout}>
        <aside className={`${styles.filters} ${filtersOpen ? styles.filtersOpen : ""}`}>
          <div className={styles.filterHead}>
            <h3>Фильтры</h3>
            <button onClick={resetFilters} className={styles.resetBtn}>Сбросить</button>
          </div>

          <FilterGroup title="Категория">
            <div className={styles.categoryList}>
              <button className={`${styles.catBtn} ${!category ? styles.catBtnActive : ""}`} onClick={() => setCategory("")}>
                Все категории
              </button>
              {categories.map((c) => (
                <button key={c.id} className={`${styles.catBtn} ${category === c.id ? styles.catBtnActive : ""}`} onClick={() => setCategory(c.id)}>
                  <CategoryIcon id={c.icon} size={16} />
                  {c.title}
                  <span className={styles.catCount}>{c.count}</span>
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Цена, сум">
            <div className={styles.priceInputs}>
              <input type="number" placeholder="от" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
              <span>—</span>
              <input type="number" placeholder="до" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>
          </FilterGroup>

          <FilterGroup title="Бренд">
            <div className={styles.brandList}>
              {brands.map((b) => (
                <label key={b} className={styles.checkboxRow}>
                  <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggleBrand(b)} />
                  {b}
                </label>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Рейтинг от">
            <div className={styles.ratingRow}>
              {[0, 3.5, 4, 4.5].map((r) => (
                <button key={r} className={`${styles.ratingBtn} ${minRating === r ? styles.ratingBtnActive : ""}`} onClick={() => setMinRating(r)}>
                  {r === 0 ? "Любой" : `${r}+`}
                </button>
              ))}
            </div>
          </FilterGroup>

          <FilterGroup title="Скидки">
            <label className={styles.checkboxRow}>
              <input type="checkbox" checked={onlyDiscount} onChange={(e) => setOnlyDiscount(e.target.checked)} />
              Только со скидкой
            </label>
          </FilterGroup>
        </aside>

        <div className={styles.results}>
          <div className={styles.resultsHead}>
            <span className={styles.resultsCount}>{filtered.length} товаров</span>
            <select className={styles.sortSelect} value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>

          {filtered.length ? (
            <div className={styles.grid}>
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className={styles.empty}>
              <p>Радар не обнаружил подходящих товаров 📡</p>
              <button className="btnGhost" onClick={resetFilters}>Сбросить фильтры</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }) {
  return (
    <div className={styles.filterGroup}>
      <h4 className={styles.filterTitle}>{title}</h4>
      {children}
    </div>
  );
}
