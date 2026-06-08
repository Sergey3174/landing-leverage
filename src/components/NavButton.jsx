import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LanguageContext } from "./LanguageContext";
import { useTelegramSafeAreaTop } from "../hooks/useTelegramSafeAreaTop";

const text = {
  en: {
    home: "Home",
    about: "Results",
    process: "Services",
    portfolio: "Portfolio",
  },
  id: {
    home: "Beranda",
    about: "Hasil",
    process: "Layanan",
    portfolio: "Portofolio",
  },
  ru: {
    home: "Главная",
    about: "О нас",
    process: "Подход",
    portfolio: "Портфолио",
  },
};

function NavButtons() {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, toggleLanguage } = useContext(LanguageContext);
  const { safeAreaInsetTop, contentSafeAreaInsetTop } =
    useTelegramSafeAreaTop();
  const t = text[language] || text.en;
  const isHome = location.pathname === "/";

  const goToSection = (hash) => {
    if (!isHome) {
      navigate({ pathname: "/", hash });
      return;
    }

    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="fixed left-1/2 z-20 flex w-[calc(100%-16px)] max-w-6xl -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-[var(--line)] bg-[rgba(12,16,32,0.86)] px-3 py-3 shadow-[var(--shadow)] backdrop-blur-xl sm:w-[calc(100%-32px)] sm:px-4"
      style={{
        top: `calc(12px + ${safeAreaInsetTop} + ${contentSafeAreaInsetTop})`,
      }}
    >
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => navigate("/")}
          className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm"
        >
          {t.home}
        </button>
        <button
          onClick={() => goToSection("#results")}
          className="rounded-full border border-[var(--line)] bg-white/4 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm"
        >
          {t.about}
        </button>
        <button
          onClick={() => goToSection("#services")}
          className="rounded-full border border-[var(--line)] bg-white/4 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm"
        >
          {t.process}
        </button>
        <button
          onClick={() => navigate("/categories-page")}
          className="rounded-full border border-[var(--line)] bg-white/4 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm"
        >
          {t.portfolio}
        </button>
      </div>

      <button
        onClick={toggleLanguage}
        className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm"
      >
        {language === "id" ? "EN" : "ID"}
      </button>
    </div>
  );
}

export default NavButtons;
