import { useContext, useEffect } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { useTelegramSafeAreaTop } from "../hooks/useTelegramSafeAreaTop";

const content = {
  en: {
    eyebrow: "Product approach",
    title: "We turn business tasks into clear digital flows and usable interfaces.",
    text: [
      "Every project starts from structure: what the user needs to do, where the value is created, and how the interface should reduce friction.",
      "From there we define screens, actions, content hierarchy, and product logic before moving into implementation.",
      "This approach helps us build websites, dashboards, and internal tools that are easier to scale and easier to maintain.",
      "The result is not just a designed page, but a working product layer that supports business goals.",
    ],
    cta: "See checklist",
  },
  id: {
    eyebrow: "Pendekatan produk",
    title: "Kami mengubah kebutuhan bisnis menjadi alur digital yang jelas dan interface yang mudah digunakan.",
    text: [
      "Setiap proyek dimulai dari struktur: apa yang perlu dilakukan user, di mana nilai bisnis terbentuk, dan bagaimana interface mengurangi friction.",
      "Setelah itu kami menentukan layar, aksi, hirarki konten, dan logika produk sebelum masuk ke implementasi.",
      "Pendekatan ini membantu kami membangun website, dashboard, dan tools internal yang lebih mudah dikembangkan dan dirawat.",
      "Hasilnya bukan hanya halaman yang didesain, tetapi layer produk yang benar-benar mendukung tujuan bisnis.",
    ],
    cta: "Lihat checklist",
  },
  ru: {
    eyebrow: "Продуктовый подход",
    title: "Мы превращаем бизнес-задачи в понятные цифровые сценарии и удобные интерфейсы.",
    text: [
      "Каждый проект начинается со структуры: что должен делать пользователь, где создаётся ценность и как интерфейс должен убирать трение.",
      "После этого мы определяем экраны, действия, иерархию контента и продуктовую логику до начала реализации.",
      "Такой подход помогает создавать сайты, дашборды и внутренние системы, которые проще масштабировать и поддерживать.",
      "В итоге получается не просто оформленная страница, а рабочий продуктовый слой под задачи бизнеса.",
    ],
    cta: "Посмотреть чеклист",
  },
};

export function TextPage() {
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
    <div className="mx-auto min-h-screen w-full max-w-5xl px-4 pb-12 pt-24 sm:px-6 lg:px-8">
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
        <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
          {t.eyebrow}
        </div>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-6xl">
          {t.title}
        </h1>
        <div className="mt-8 space-y-4 text-lg leading-8 text-[var(--muted)]">
          {t.text.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <button
          onClick={() => navigate("/table-page")}
          className="mt-8 rounded-full bg-[var(--accent)] px-6 py-3 text-slate-950"
        >
          {t.cta}
        </button>
      </section>

      <SiteFooter className="mt-8 max-w-none px-0 sm:px-0 lg:px-0" />
    </div>
  );
}

export default TextPage;
