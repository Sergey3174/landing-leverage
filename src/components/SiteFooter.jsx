import { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "./LanguageContext";
import { landingContent } from "../content/landingContent";
import logo from "../assets/whiteLogoSmal.png";

function SocialIcon({ type }) {
  const icons = {
    telegram: (
      <path
        d="M20 5L3.8 11.2c-.7.3-.7 1.3.1 1.5l4.1 1.3 1.5 4.4c.2.7 1.1.8 1.5.2l2.3-3 4.5 3.3c.6.4 1.4.1 1.5-.7L21 5.9c.1-.7-.6-1.2-1.3-.9zM9 13.8l8-6.2-6.1 7.6-.3 2.6L9 13.8z"
        fill="currentColor"
      />
    ),
    instagram: (
      <>
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <circle
          cx="12"
          cy="12"
          r="3.4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <circle cx="16.8" cy="7.4" r="1" fill="currentColor" />
      </>
    ),
    facebook: (
      <>
        <path
          d="M13.3 20v-6.3h2.2l.4-2.6h-2.6V9.5c0-.7.2-1.3 1.3-1.3h1.4V6c-.3 0-.9-.1-1.8-.1-1.8 0-3 1.1-3 3.2v2h-2v2.6h2V20h2.8z"
          fill="currentColor"
        />
      </>
    ),
  };

  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold transition hover:border-gold/50 hover:bg-gold/16">
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        {icons[type]}
      </svg>
    </span>
  );
}

export function SiteFooter({ className = "" }) {
  const { language } = useContext(LanguageContext);
  const locale = landingContent[language] || landingContent.en;
  const { shared } = locale;

  return (
    <footer
      className={`mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-6 sm:px-8 lg:px-12 ${className}`}
    >
      <div className="flex flex-col gap-4 text-sm text-muted lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-x-6 lg:gap-y-3">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Leverage" className="h-8 w-auto opacity-95" />
          <span className="text-sm font-medium uppercase tracking-[0.22em] text-ivory/78">
            {shared.brand}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link to="/privacy-policy" className="transition hover:text-gold">
            {shared.policy}
          </Link>
          <Link to="/contact" className="transition hover:text-gold">
            {shared.contact}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {shared.contactLines.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {["telegram", "instagram", "facebook"].map((item) => (
            <a
              key={item}
              href="#"
              aria-label={item}
              className="transition hover:opacity-85"
            >
              <SocialIcon type={item} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
