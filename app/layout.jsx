import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import AuthModal from "../components/AuthModal";
import { StoreProvider } from "../lib/store";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--f-display", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--f-body", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

export const metadata = {
  title: "PriceRadar — сканируем рынок, находим лучшую цену",
  description: "Поиск и сравнение цен на технику в разных магазинах. AI-поиск, история цен, избранное и сравнение товаров.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <AuthModal />
        </StoreProvider>
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border-soft)", marginTop: 80 }}>
      <div className="container" style={{ padding: "40px 24px", display: "flex", flexWrap: "wrap", gap: 20, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-display)", fontWeight: 600 }}>
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--signal)", boxShadow: "0 0 10px 2px var(--signal-dim)" }} />
          Price<span style={{ color: "var(--signal)" }}>Radar</span>
        </div>
        <p style={{ fontSize: 13, color: "var(--text-faint)" }}>
          © {new Date().getFullYear()} PriceRadar. Демо-проект: цены и магазины — mock-данные.
        </p>
      </div>
    </footer>
  );
}
