"use client";

import { useState, useEffect } from "react";
import styles from "./AuthModal.module.css";
import { useAuth } from "../lib/store";

export default function AuthModal() {
  const { authModal, closeAuth, login, register } = useAuth();
  const [mode, setMode] = useState(authModal?.mode || "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (authModal?.open) {
      setMode(authModal.mode || "login");
      setError("");
    }
  }, [authModal?.open, authModal?.mode]);

  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") closeAuth(); }
    if (authModal?.open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [authModal?.open, closeAuth]);

  if (!authModal?.open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 4) {
      setError("Введите корректный email и пароль (мин. 4 символа)");
      return;
    }
    const result = mode === "login" ? login(email, password) : register(name, email, password);
    if (result?.ok) closeAuth();
  }

  return (
    <div className={styles.overlay} onMouseDown={(e) => { if (e.target === e.currentTarget) closeAuth(); }}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={closeAuth} aria-label="Закрыть">✕</button>

        <div className={styles.radarIcon}>
          <span className={styles.radarRing} />
          <span className={styles.radarRing2} />
          <span className={styles.radarDot} />
        </div>

        <h2 className={styles.title}>{mode === "login" ? "С возвращением" : "Создать профиль"}</h2>
        <p className={styles.subtitle}>
          {authModal.reason || "Доступ к избранному, сравнению и отслеживанию цен"}
        </p>

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${mode === "login" ? styles.tabActive : ""}`} onClick={() => setMode("login")}>Вход</button>
          <button className={`${styles.tab} ${mode === "register" ? styles.tabActive : ""}`} onClick={() => setMode("register")}>Регистрация</button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {mode === "register" && (
            <label className={styles.field}>
              <span>Имя</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Как к вам обращаться" />
            </label>
          )}
          <label className={styles.field}>
            <span>Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </label>
          <label className={styles.field}>
            <span>Пароль</span>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Минимум 4 символа" />
          </label>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={`btnPrimary ${styles.submit}`}>
            {mode === "login" ? "Войти" : "Зарегистрироваться"}
          </button>
        </form>

        <p className={styles.hint}>
          Это демо-версия: данные сохраняются локально в браузере и не отправляются на сервер.
        </p>
      </div>
    </div>
  );
}
