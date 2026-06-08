import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LanguageContext } from "./LanguageContext";
import { landingContent } from "../content/landingContent";
import logo from "../assets/whiteLogoSmal.png";

function scrollToId(id) {
  const target = document.getElementById(id);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function Header({ activeKey = "" }) {
  const { language, toggleLanguage } = useContext(LanguageContext);
  const navigate = useNavigate();
  const location = useLocation();
  const locale = landingContent[language] || landingContent.en;
  const { shared } = locale;
  const isHome = location.pathname === "/";

  const openSection = (id) => {
    if (isHome) {
      scrollToId(id);
      return;
    }

    navigate(`/#${id}`);
  };

  const navClass = (key) =>
    key === activeKey ? "text-gold" : "transition hover:text-gold";

  return (
    <header className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-3 text-left"
      >
        <img src={logo} alt="Leverage" className="h-8 w-auto opacity-95" />
        <span className="text-sm font-medium uppercase tracking-[0.22em] text-ivory/78">
          {shared.brand}
        </span>
      </button>

      <nav className="flex flex-wrap items-center gap-4 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        <button onClick={() => navigate("/")} className={navClass("home")}>
          {shared.home}
        </button>
        <button
          onClick={() => openSection("services")}
          className={navClass("services")}
        >
          {shared.services}
        </button>
        <button
          onClick={() => openSection("process")}
          className={navClass("process")}
        >
          {shared.process}
        </button>
        <button
          onClick={() => navigate("/categories-page")}
          className={navClass("portfolio")}
        >
          {shared.portfolio}
        </button>
        <button
          onClick={() => navigate("/contact")}
          className={navClass("contact")}
        >
          {shared.contact}
        </button>
      </nav>

      <button
        onClick={toggleLanguage}
        className="premium-button border border-gold/25 bg-white/[0.04] text-ivory"
      >
        {language === "id" ? "EN" : "ID"}
      </button>
    </header>
  );
}

export default Header;
