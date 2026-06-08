import { useContext, useEffect } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { useTelegramSafeAreaTop } from "../hooks/useTelegramSafeAreaTop";

const content = {
  en: {
    title: "Capabilities checklist",
    subtitle:
      "A quick overview of the kinds of digital work the team can design and build.",
    cta: "Contact team",
    items: [
      ["Corporate websites", "Responsive frontend", "Custom scope"],
      ["Landing pages", "Fast launch", "Custom scope"],
      ["Client dashboards", "Product logic", "Custom scope"],
      ["Admin panels", "Role-based flows", "Custom scope"],
      ["Internal systems", "Operations support", "Custom scope"],
      ["UX/UI design", "From structure to visuals", "Custom scope"],
    ],
  },
  id: {
    title: "Checklist capability",
    subtitle:
      "Gambaran singkat jenis pekerjaan digital yang bisa dirancang dan dibangun oleh tim.",
    cta: "Hubungi tim",
    items: [
      ["Website perusahaan", "Frontend responsif", "Scope kustom"],
      ["Landing page", "Launch cepat", "Scope kustom"],
      ["Dashboard klien", "Logika produk", "Scope kustom"],
      ["Panel admin", "Role-based flow", "Scope kustom"],
      ["Sistem internal", "Dukungan operasional", "Scope kustom"],
      ["Desain UX/UI", "Dari struktur ke visual", "Scope kustom"],
    ],
  },
  ru: {
    title: "Чеклист возможностей",
    subtitle:
      "Короткий обзор цифровых задач, которые команда может спроектировать и реализовать.",
    cta: "Связаться с командой",
    items: [
      ["Корпоративные сайты", "Адаптивный фронтенд", "Индивидуальный объём"],
      ["Лендинги", "Быстрый запуск", "Индивидуальный объём"],
      ["Клиентские дашборды", "Продуктовая логика", "Индивидуальный объём"],
      ["Админ-панели", "Role-based сценарии", "Индивидуальный объём"],
      ["Внутренние системы", "Поддержка операционки", "Индивидуальный объём"],
      ["UX/UI дизайн", "От структуры до визуала", "Индивидуальный объём"],
    ],
  },
};

export function TablePage() {
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const { pathname } = useLocation();
  const { language } = useContext(LanguageContext);
  const { safeAreaInsetTop, contentSafeAreaInsetTop } =
    useTelegramSafeAreaTop();
  const t = content[language] || content.en;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigationType]);

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl px-4 pb-12 pt-24 sm:px-6 lg:px-8">
      <div
        className="fixed left-4 z-20 sm:left-6"
        style={{
          top: `calc(16px + ${safeAreaInsetTop} + ${contentSafeAreaInsetTop})`,
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="rounded-full border border-white/12 bg-[var(--panel)] px-4 py-2 text-white shadow-[var(--shadow)] backdrop-blur-xl"
        >
          ←
        </button>
      </div>

      <section className="rounded-[32px] border border-white/12 bg-[var(--panel)] p-7 shadow-[var(--shadow)] backdrop-blur-xl sm:p-10">
        <h1 className="text-4xl font-semibold sm:text-6xl">{t.title}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-7 text-[var(--muted)]">
          {t.subtitle}
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {t.items.map(([name, time, price]) => (
            <article
              key={name}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6"
            >
              <div className="text-2xl font-semibold text-white">{name}</div>
              <div className="mt-4 text-base text-[var(--muted)]">{time}</div>
              <div className="mt-2 text-3xl font-semibold text-[var(--accent-strong)]">
                {price}
              </div>
            </article>
          ))}
        </div>

        <a
          href="https://t.me/leverageindogroup_bot"
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-slate-950"
        >
          {t.cta}
        </a>
      </section>

      <SiteFooter className="mt-8 max-w-none px-0 sm:px-0 lg:px-0" />
    </div>
  );
}

export default TablePage;
