"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Header.module.css";
import { useAuth, useFavorites, useCompare } from "../lib/store";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, openAuth } = useAuth();
  const { favorites } = useFavorites();
  const { compare } = useCompare();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function submitSearch(e) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
    setNavOpen(false);
  }

  const links = [
    { href: "/catalog", label: "Каталог" },
    { href: "/compare", label: `Сравнение${compare.length ? ` (${compare.length})` : ""}` },
    { href: "/favorites", label: `Избранное${favorites.length ? ` (${favorites.length})` : ""}` },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="PriceRadar — на главную">
          <span className={styles.logoMark}>
            <span className={styles.logoRing} />
            <span className={styles.logoDot} />
          </span>
          <span className={styles.logoText}>
            Price<span className={styles.logoAccent}>Radar</span>
          </span>
        </Link>

        <form className={styles.search} onSubmit={submitSearch} role="search">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" className={styles.searchIcon}>
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            className={styles.searchInput}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти товар или спросить AI: «смартфон до 3 млн»"
          />
          <button type="submit" className={styles.searchBtn}>Найти</button>
        </form>

        <nav className={`${styles.nav} ${navOpen ? styles.navOpen : ""}`}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.navLink} ${pathname === l.href ? styles.navLinkActive : ""}`}
              onClick={() => setNavOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          {user ? (
            <div className={styles.userMenu} ref={menuRef}>
              <button className={styles.userBtn} onClick={() => setMenuOpen((v) => !v)}>
                <span className={styles.avatar}>{user.name.charAt(0).toUpperCase()}</span>
                <span className={styles.userName}>{user.name}</span>
              </button>
              {menuOpen && (
                <div className={styles.dropdown}>
                  <div className={styles.dropdownEmail}>{user.email}</div>
                  <Link href="/favorites" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Избранное</Link>
                  <Link href="/compare" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Сравнение</Link>
                  <button className={styles.dropdownItem} onClick={() => { logout(); setMenuOpen(false); }}>
                    Выйти
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="btnGhost" onClick={() => openAuth("login")}>Войти</button>
          )}
          <button className={styles.burger} onClick={() => setNavOpen((v) => !v)} aria-label="Меню">
            <span /><span /><span />
          </button>
        </div>
      </div>

      <form className={styles.mobileSearch} onSubmit={submitSearch} role="search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className={styles.searchIcon}>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          className={styles.searchInput}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Найти товар или спросить AI…"
        />
      </form>
    </header>
  );
}
