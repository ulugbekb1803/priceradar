"use client";

// ============================================================================
// lib/store.jsx — глобальное клиентское состояние PriceRadar.
//
// Три независимых контекста: авторизация, избранное, сравнение. Всё сейчас
// хранится в localStorage как mock. При подключении backend:
//   - AuthContext.login/register -> POST /api/auth/login|register (httpOnly cookie)
//   - Favorites/Compare -> синхронизировать с /api/favorites, /api/compare по userId
// ============================================================================

import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";

const AuthContext = createContext(null);
const FavoritesContext = createContext(null);
const CompareContext = createContext(null);

const LS_USER = "priceradar_user";
const LS_FAV = "priceradar_favorites";
const LS_CMP = "priceradar_compare";

function readLS(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeLS(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function StoreProvider({ children }) {
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [compare, setCompare] = useState([]);
  const [authModal, setAuthModal] = useState({ open: false, mode: "login", reason: "" });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(readLS(LS_USER, null));
    setFavorites(readLS(LS_FAV, []));
    setCompare(readLS(LS_CMP, []));
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) writeLS(LS_FAV, favorites); }, [favorites, hydrated]);
  useEffect(() => { if (hydrated) writeLS(LS_CMP, compare); }, [compare, hydrated]);

  // ---------------- Auth ----------------
  const login = useCallback((email, password) => {
    // Mock: реальная проверка пароля будет на backend. Здесь просто создаём сессию.
    const name = email.split("@")[0];
    const nextUser = { name: capitalize(name), email };
    setUser(nextUser);
    writeLS(LS_USER, nextUser);
    return { ok: true };
  }, []);

  const register = useCallback((name, email, password) => {
    const nextUser = { name: name || capitalize(email.split("@")[0]), email };
    setUser(nextUser);
    writeLS(LS_USER, nextUser);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    writeLS(LS_USER, null);
  }, []);

  const requireAuth = useCallback((reason = "") => {
    if (user) return true;
    setAuthModal({ open: true, mode: "login", reason });
    return false;
  }, [user]);

  const authValue = useMemo(() => ({
    user, login, register, logout, requireAuth,
    authModal, openAuth: (mode = "login", reason = "") => setAuthModal({ open: true, mode, reason }),
    closeAuth: () => setAuthModal((s) => ({ ...s, open: false })),
    hydrated,
  }), [user, login, register, logout, requireAuth, authModal, hydrated]);

  // ---------------- Favorites ----------------
  const toggleFavorite = useCallback((productId) => {
    if (!requireAuth("Войдите, чтобы сохранять товары в избранное")) return;
    setFavorites((prev) => prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]);
  }, [requireAuth]);

  const favValue = useMemo(() => ({
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite,
  }), [favorites, toggleFavorite]);

  // ---------------- Compare ----------------
  const toggleCompare = useCallback((productId) => {
    setCompare((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 4) return prev; // max 4 to compare
      return [...prev, productId];
    });
  }, []);
  const clearCompare = useCallback(() => setCompare([]), []);

  const cmpValue = useMemo(() => ({
    compare,
    isCompared: (id) => compare.includes(id),
    toggleCompare,
    clearCompare,
  }), [compare, toggleCompare, clearCompare]);

  return (
    <AuthContext.Provider value={authValue}>
      <FavoritesContext.Provider value={favValue}>
        <CompareContext.Provider value={cmpValue}>
          {children}
        </CompareContext.Provider>
      </FavoritesContext.Provider>
    </AuthContext.Provider>
  );
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

export function useAuth() {
  return useContext(AuthContext);
}
export function useFavorites() {
  return useContext(FavoritesContext);
}
export function useCompare() {
  return useContext(CompareContext);
}
