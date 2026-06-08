import { useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { landingContent } from "../content/landingContent";
import { MOCK_DATA } from "../mockCategories";
import scribble from "../assets/Wallpaper2.png";

function scrollToId(id) {
  const target = document.getElementById(id);

  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function getLocalizedValue(language, primaryValue, russianValue) {
  if (language === "ru") {
    return russianValue || primaryValue;
  }

  return primaryValue;
}

function MiniIcon({ type, className = "" }) {
  const icons = {
    spark: (
      <path
        d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"
        fill="currentColor"
      />
    ),
    screen: (
      <>
        <rect
          x="4"
          y="5"
          width="16"
          height="11"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M9 19h6"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
    layers: (
      <>
        <path
          d="M12 5l7 4-7 4-7-4 7-4z"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M5 12l7 4 7-4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M5 15l7 4 7-4"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
          strokeLinecap="round"
        />
      </>
    ),
    flow: (
      <>
        <rect
          x="4"
          y="6"
          width="6"
          height="4"
          rx="1.2"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <rect
          x="14"
          y="6"
          width="6"
          height="4"
          rx="1.2"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <rect
          x="9"
          y="14"
          width="6"
          height="4"
          rx="1.2"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M10 8h4M12 10v4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
    case: (
      <>
        <rect
          x="4"
          y="7"
          width="16"
          height="11"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M9 7V5h6v2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
    code: (
      <>
        <path
          d="M9 8l-4 4 4 4M15 8l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M13 6l-2 12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
    rocket: (
      <>
        <path
          d="M14 5c2.6 1 4 3.4 5 6-2.1 1-4.5 2.4-7 5l-3-3c2.6-2.5 4-4.9 5-8z"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M9 14l-2 5 5-2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="14.5" cy="9.5" r="1" fill="currentColor" />
      </>
    ),
  };

  return (
    <span
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5">
        {icons[type] || icons.spark}
      </svg>
    </span>
  );
}

function SectionHeading({ eyebrow, title, text, centered = false }) {
  return (
    <div
      className={
        centered ? "mx-auto max-w-[760px] text-center" : "max-w-[720px]"
      }
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-4">{title}</h2>
      <p className="section-text mt-5">{text}</p>
    </div>
  );
}

export function First() {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [visibleProjectIndex, setVisibleProjectIndex] = useState(0);
  const [isProjectVisible, setIsProjectVisible] = useState(true);
  const locale = landingContent[language] || landingContent.en;
  const { shared, home } = locale;
  const featuredProjects = useMemo(
    () => MOCK_DATA.filter((project) => project.general_photo).slice(0, 6),
    [],
  );
  const activeProject = featuredProjects[visibleProjectIndex] || null;
  const previewProjects = featuredProjects.slice(0, 6);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const id = location.hash.replace("#", "");
    const timer = window.setTimeout(() => scrollToId(id), 120);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  useEffect(() => {
    if (!featuredProjects.length) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveProjectIndex(
        (current) => (current + 1) % featuredProjects.length,
      );
    }, 4500);

    return () => window.clearInterval(timer);
  }, [featuredProjects.length]);

  useEffect(() => {
    if (!featuredProjects.length) {
      return undefined;
    }

    if (activeProjectIndex === visibleProjectIndex) {
      return undefined;
    }

    setIsProjectVisible(false);

    const timer = window.setTimeout(() => {
      setVisibleProjectIndex(activeProjectIndex);
      setIsProjectVisible(true);
    }, 220);

    return () => window.clearTimeout(timer);
  }, [activeProjectIndex, featuredProjects.length, visibleProjectIndex]);

  return (
    <div className="premium-shell">
      <div className="premium-backdrop">
        <div className="premium-glow premium-glow-left" />
        <div className="premium-glow premium-glow-right" />
      </div>

      <div className="relative w-full px-0 py-0">
        <div className="glass-panel overflow-hidden rounded-none border-x-0 border-t-0">
          <section className="relative mx-auto w-full max-w-[1280px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
            <img
              src={scribble}
              alt=""
              className="pointer-events-none absolute -right-28 top-8 hidden w-[420px] opacity-[0.05] lg:block"
            />

            <Header activeKey="home" />

            <div
              id="hero"
              className="relative z-10 mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] "
            >
              <div className="max-w-[660px]">
                <div className="inline-flex rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                  {home.badge}
                </div>

                <h1 className="mt-7 max-w-[780px] font-display text-[3rem] leading-[1.02] text-ivory sm:text-[3.5rem] lg:text-[4.5rem]">
                  {home.titleTop}
                  <span className="block pb-[0.08em] bg-[linear-gradient(90deg,#f7f1e8_0%,#d8b56d_42%,#8dd6c9_100%)] bg-clip-text leading-[1.08] text-transparent">
                    {home.titleAccent}
                  </span>
                </h1>

                <p className="section-text mt-6 max-w-[560px]">{home.text}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => navigate("/categories-page")}
                    className="premium-button bg-gold text-graphite hover:bg-ivory"
                  >
                    {home.primary}
                  </button>
                  <a
                    href="https://t.me/leverageindogroup_bot"
                    target="_blank"
                    rel="noreferrer"
                    className="premium-button border border-white/10 bg-white/[0.05] text-ivory hover:border-gold/40 hover:text-gold"
                  >
                    {home.secondary}
                  </a>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 rounded-[32px] bg-[radial-gradient(circle_at_top,rgba(216,181,109,0.16),transparent_42%),linear-gradient(160deg,rgba(255,255,255,0.08),transparent_36%,rgba(31,122,104,0.16))]" />
                <div className="glass-panel relative grid gap-5 rounded-[30px] p-5 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-muted">
                      Digital studio
                    </div>
                    <div className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-gold">
                      premium system
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {home.metrics.map((item) => (
                      <article
                        key={item.label}
                        className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5"
                      >
                        <div className="font-display text-4xl leading-none text-ivory">
                          {item.value}
                        </div>
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {item.label}
                        </p>
                      </article>
                    ))}
                  </div>

                  <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="rounded-[28px] border border-gold/20 bg-[linear-gradient(180deg,rgba(216,181,109,0.12),rgba(255,255,255,0.03))] p-5">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-gold">
                        site structure
                      </div>
                      <div className="mt-4 space-y-3">
                        {[
                          { label: "Hero", icon: "spark" },
                          { label: "Trust metrics", icon: "screen" },
                          { label: "Services", icon: "layers" },
                          { label: "Process", icon: "flow" },
                          { label: "Portfolio", icon: "case" },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className="flex items-center gap-3 rounded-[18px] border border-white/10 bg-graphite/70 px-4 py-3 text-sm text-ivory/84"
                          >
                            <MiniIcon
                              type={item.icon}
                              className="h-8 w-8 shrink-0"
                            />
                            <span>{item.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="relative min-h-[320px] overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,#181b18,#0f1110)]">
                      <div className="absolute left-6 top-6 right-6 h-24 rounded-[22px] border border-gold/15 bg-[linear-gradient(135deg,rgba(216,181,109,0.18),rgba(255,255,255,0.04))]" />
                      <div className="absolute left-10 top-20 right-10 bottom-10 rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))]" />
                      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/30 bg-[radial-gradient(circle_at_30%_30%,rgba(247,241,232,0.18),rgba(216,181,109,0.2)_42%,rgba(15,17,16,0.85)_72%)] shadow-[0_0_60px_rgba(216,181,109,0.12)]" />
                      <div className="absolute bottom-6 left-6 right-6 rounded-[20px] border border-white/10 bg-graphite/80 p-4 text-sm leading-6 text-muted">
                        Portfolio uses the same presentation system and stays
                        visually connected to the rest of the site.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto grid w-full max-w-[1280px] gap-6 border-t border-white/10 px-5 py-12 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-12">
            <div className="p-1 sm:p-2">
              <SectionHeading
                eyebrow={home.resultsEyebrow}
                title={home.resultsTitle}
                text={home.resultsText}
              />
            </div>

            <div className="grid gap-4 ">
              {home.resultsCards.map((item, index) => (
                <article
                  key={item}
                  className={`rounded-[30px] border p-6 ${
                    index === 0
                      ? "border-[rgba(216,181,109,0.18)] bg-[rgba(216,181,109,0.08)]"
                      : "border-white/10 bg-white/[0.035]"
                  }`}
                >
                  <div className="mb-6 flex items-center gap-4">
                    <MiniIcon
                      type={["screen", "spark", "case"][index] || "spark"}
                    />
                    <div className="text-[11px] uppercase tracking-[0.2em] text-gold">
                      0{index + 1}
                    </div>
                  </div>
                  <p className="text-sm leading-7 text-ivory/82">{item}</p>
                </article>
              ))}
            </div>
          </section>

          {activeProject && (
            <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
              <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
                <div className="h-full flex flex-col">
                  <SectionHeading
                    eyebrow="Featured Work"
                    title="A real project slider built into the homepage."
                    text="Instead of abstract placeholders, the homepage now highlights real cases from your portfolio in the same premium presentation style."
                  />

                  <div className="mt-8 flex flex-wrap gap-3">
                    {featuredProjects.map((project, index) => (
                      <button
                        key={`${project.project_name}-${index}`}
                        onClick={() => setActiveProjectIndex(index)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                          index === activeProjectIndex
                            ? "border-gold/40 bg-gold/10 text-gold"
                            : "border-white/10 bg-white/[0.04] text-muted hover:border-gold/30 hover:text-ivory"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </button>
                    ))}
                  </div>

                  <div
                    className={`mt-4 lg:mt-auto min-h-[340px] rounded-[28px] border border-white/10 bg-white/[0.04] p-6 transition-opacity duration-300 ${
                      isProjectVisible ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                      {getLocalizedValue(
                        language,
                        activeProject.category,
                        activeProject.category_ru,
                      )}
                    </div>
                    <h3
                      className="mt-4 min-h-[4.6rem] text-3xl font-semibold leading-tight text-ivory"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {getLocalizedValue(
                        language,
                        activeProject.project_name,
                        activeProject.project_name_ru,
                      )}
                    </h3>
                    <p
                      className="mt-4 min-h-[84px] text-sm leading-7 text-muted"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {(
                        getLocalizedValue(
                          language,
                          activeProject.description,
                          activeProject.description_ru,
                        ) || ""
                      ).slice(0, 220)}
                    </p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-sm text-ivory/78">
                        {activeProject.price || "Custom"}
                      </div>
                      <button
                        onClick={() =>
                          navigate(`/project/${activeProjectIndex}`, {
                            state: {
                              project: activeProject,
                              categoryKey: activeProject.category,
                            },
                          })
                        }
                        className="premium-button bg-gold text-graphite hover:bg-ivory"
                      >
                        View Project
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <button
                    onClick={() =>
                      navigate(`/project/${visibleProjectIndex}`, {
                        state: {
                          project: activeProject,
                          categoryKey: activeProject.category,
                        },
                      })
                    }
                    className={`group overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#181b18,#0f1110)] p-3 text-left transition-opacity duration-300 ${
                      isProjectVisible ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-[26px] border border-white/10">
                      <img
                        src={activeProject.general_photo}
                        alt={activeProject.project_name}
                        className="h-[420px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="grid gap-4 sm:grid-cols-3">
                    {featuredProjects.map((project, index) => (
                      <button
                        key={`${project.project_name}-thumb-${index}`}
                        onClick={() => setActiveProjectIndex(index)}
                        className={`overflow-hidden rounded-[22px] border p-2 transition ${
                          index === activeProjectIndex
                            ? "border-gold/40 bg-gold/10"
                            : "border-white/10 bg-white/[0.04] hover:border-gold/30"
                        }`}
                      >
                        <img
                          src={project.general_photo}
                          alt={project.project_name}
                          className="h-24 w-full rounded-[16px] object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "Clear communication",
                    text: "We turn complex product or website tasks into simple steps, deadlines, and visible progress.",
                    icon: "flow",
                    accent: "gold",
                  },
                  {
                    title: "Strong visual taste",
                    text: "Interfaces and pages feel more premium, more structured, and easier to trust at first glance.",
                    icon: "spark",
                    accent: "emerald",
                  },
                  {
                    title: "Real implementation",
                    text: "We do not stop at concepts. Design and frontend execution stay connected through the whole process.",
                    icon: "code",
                    accent: "gold",
                  },
                  {
                    title: "Case-driven thinking",
                    text: "Every page is built to support credibility, portfolio presentation, and a stronger business impression.",
                    icon: "case",
                    accent: "emerald",
                  },
                ].map((item, index) => (
                  <article
                    key={`${item.title}-${index}`}
                    className={`rounded-[28px] border p-6 ${
                      item.accent === "gold"
                        ? "border-gold/20 bg-[linear-gradient(180deg,rgba(216,181,109,0.12),rgba(255,255,255,0.03))]"
                        : "border-white/10 bg-[linear-gradient(180deg,rgba(31,122,104,0.14),rgba(255,255,255,0.03))]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <MiniIcon type={item.icon} className="shrink-0" />
                      <h3 className="text-xl font-semibold text-ivory">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-muted">
                      {item.text}
                    </p>
                  </article>
                ))}
              </div>

              <div>
                <SectionHeading
                  eyebrow={home.aboutEyebrow}
                  title={home.aboutTitle}
                  text={home.aboutText}
                />
                <div className="mt-8 grid gap-3">
                  {home.aboutPoints.map((item) => (
                    <div
                      key={item}
                      className="rounded-[20px] border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-7 text-ivory/82"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="services"
            className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12"
          >
            <SectionHeading
              eyebrow={home.serviceEyebrow}
              title={home.serviceTitle}
              text={home.serviceText}
              centered
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {home.services.map((service) => (
                <article
                  key={service.id}
                  className="group rounded-[28px] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-2 hover:border-gold/40 hover:bg-white/[0.075]"
                >
                  <div className="flex items-center justify-between">
                    <MiniIcon
                      type={
                        ["screen", "layers", "code", "spark", "case", "rocket"][
                          Number(service.id) - 1
                        ] || "spark"
                      }
                    />
                    <div className="text-[11px] uppercase tracking-[0.18em] text-gold/90">
                      {service.id}
                    </div>
                  </div>
                  <h3 className="mt-7 text-xl font-semibold text-ivory">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {service.text}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="process"
            className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12"
          >
            <SectionHeading
              eyebrow={home.processEyebrow}
              title={home.processTitle}
              text={home.processText}
            />

            <div className="relative mt-12 grid gap-6 lg:grid-cols-4">
              <div className="timeline-line hidden lg:block" />
              {home.timeline.map((item) => (
                <article
                  key={item.step}
                  className="relative rounded-[28px] border border-white/10 bg-white/[0.04] p-6"
                >
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-graphite text-sm font-semibold text-gold">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="portfolio"
            className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12"
          >
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <SectionHeading
                  eyebrow={home.portfolioEyebrow}
                  title={home.portfolioTitle}
                  text={home.portfolioText}
                />
                <div className="mt-8 grid gap-3">
                  {home.portfolioCards.map((item) => (
                    <div
                      key={item}
                      className="rounded-[20px] border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-7 text-ivory/82"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-[28px] border border-gold/20 bg-[linear-gradient(180deg,rgba(216,181,109,0.14),rgba(255,255,255,0.03))] p-6">
                  <MiniIcon type="case" />
                  <div className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    Portfolio
                  </div>
                  <div className="mt-5 font-display text-4xl leading-none text-ivory">
                    Cases
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Categories and projects are presented as a seamless
                    continuation of the company website.
                  </p>
                </article>

                <article className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
                  <MiniIcon type="screen" />
                  <div className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    Case pages
                  </div>
                  <div className="mt-5 font-display text-4xl leading-none text-ivory">
                    Gallery
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Individual projects use cover images, embedded video,
                    galleries, and structured descriptions.
                  </p>
                </article>

                <article className="rounded-[28px] border border-gold/20 bg-[linear-gradient(180deg,rgba(31,122,104,0.14),rgba(255,255,255,0.03))] p-6">
                  <MiniIcon type="flow" />
                  <div className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    Navigation
                  </div>
                  <div className="mt-5 font-display text-4xl leading-none text-ivory">
                    Flow
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Visitors can move from company positioning to categories and
                    detailed projects without losing context.
                  </p>
                </article>

                <article className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">
                  <MiniIcon type="rocket" />
                  <div className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    Media
                  </div>
                  <div className="mt-5 font-display text-4xl leading-none text-ivory">
                    Motion
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    Covers, video, galleries, and structured descriptions help
                    each case feel more complete and alive.
                  </p>
                </article>

                <button
                  onClick={() => navigate("/categories-page")}
                  className="premium-button col-span-full bg-gold text-graphite hover:bg-ivory"
                >
                  {home.primary}
                </button>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 text-center sm:px-8 lg:px-12">
            <SectionHeading
              eyebrow={shared.contact}
              title={home.ctaTitle}
              text={home.ctaText}
              centered
            />
            <button
              onClick={() => navigate("/contact")}
              className="premium-button mt-8 bg-gold text-graphite hover:bg-ivory"
            >
              {home.ctaButton}
            </button>
          </section>

          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

export default First;
