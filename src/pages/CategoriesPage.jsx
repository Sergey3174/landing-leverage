import { useContext, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { landingContent } from "../content/landingContent";
import { MOCK_DATA } from "../mockCategories";

function getLocalizedValue(language, primaryValue, russianValue) {
  if (language === "ru") {
    return russianValue || primaryValue;
  }

  return primaryValue;
}

function CategoriesPage() {
  const [projects, setProjects] = useState([]);
  const [currentCategoryKey, setCurrentCategoryKey] = useState(null);
  const [loading, setLoading] = useState(false);
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const location = useLocation();
  const locale = landingContent[language] || landingContent.en;
  const { shared, portfolio } = locale;

  useEffect(() => {
    setLoading(true);
    setProjects(MOCK_DATA);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (location.state?.categoryKey) {
      setCurrentCategoryKey(location.state.categoryKey);
    }
  }, [location.state]);

  const uniqueCategories = useMemo(
    () => [
      ...new Map(
        projects.map((item) => [
          item.category,
          {
            key: item.category,
            name: getLocalizedValue(language, item.category, item.category_ru),
          },
        ]),
      ).values(),
    ],
    [language, projects],
  );

  const filteredProjects = currentCategoryKey
    ? projects.filter((project) => project.category === currentCategoryKey)
    : [];

  return (
    <div className="premium-shell">
      <div className="premium-backdrop">
        <div className="premium-glow premium-glow-left" />
        <div className="premium-glow premium-glow-right" />
      </div>

      <div className="relative w-full px-0 py-0">
        <div className="glass-panel overflow-hidden rounded-none border-x-0 border-t-0">
          <section className="mx-auto w-full max-w-[1280px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
            <Header activeKey="portfolio" />

            <div className="mt-12 grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
              <div className="max-w-[680px]">
                <div className="inline-flex rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                  {portfolio.badge}
                </div>
                <h1 className="mt-7 font-display text-[3rem] leading-[0.94] text-ivory sm:text-[4.25rem] lg:text-[5rem]">
                  {portfolio.title}
                </h1>
                <p className="section-text mt-6 max-w-[580px]">
                  {portfolio.text}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => navigate("/")}
                    className="premium-button bg-gold text-graphite hover:bg-ivory"
                  >
                    {portfolio.backHome}
                  </button>
                  <a
                    href="https://t.me/leverageindogroup_bot"
                    target="_blank"
                    rel="noreferrer"
                    className="premium-button border border-white/10 bg-white/[0.05] text-ivory hover:border-gold/40 hover:text-gold"
                  >
                    {shared.discuss}
                  </a>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <article className="glass-panel rounded-[28px] p-6">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {portfolio.categorySource}
                  </div>
                  <div className="mt-5 font-display text-4xl leading-none text-ivory">
                    Format
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {portfolio.categorySourceValue}
                  </p>
                </article>

                <article className="glass-panel rounded-[28px] p-6">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {portfolio.activeMode}
                  </div>
                  <div className="mt-5 font-display text-4xl leading-none text-ivory">
                    {currentCategoryKey
                      ? filteredProjects.length
                      : uniqueCategories.length}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {currentCategoryKey
                      ? portfolio.projectsTitle
                      : portfolio.activeModeValue}
                  </p>
                </article>

                <article className="glass-panel col-span-full rounded-[28px] p-6">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {portfolio.overviewEyebrow}
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {portfolio.overviewText}
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[760px]">
                <p className="section-eyebrow">{portfolio.overviewEyebrow}</p>
                <h2 className="section-title mt-4">
                  {currentCategoryKey
                    ? portfolio.projectsTitle
                    : portfolio.categoriesTitle}
                </h2>
                <p className="section-text mt-5">{portfolio.overviewText}</p>
              </div>

              {currentCategoryKey && (
                <button
                  onClick={() => setCurrentCategoryKey(null)}
                  className="premium-button border border-white/10 bg-white/[0.04] text-ivory hover:border-gold/40 hover:text-gold"
                >
                  {portfolio.backToCategories}
                </button>
              )}
            </div>

            <div className="mt-10">
              {loading && (
                <div className="flex min-h-[280px] flex-col items-center justify-center gap-5 rounded-[28px] border border-white/10 bg-white/[0.04]">
                  <div className="h-16 w-16 animate-spin rounded-full border-4 border-white/12 border-t-gold" />
                  <div className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    {portfolio.loading}
                  </div>
                </div>
              )}

              {!loading && !currentCategoryKey && (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {uniqueCategories.map((category, index) => (
                    <button
                      key={category.key}
                      onClick={() => setCurrentCategoryKey(category.key)}
                      className="group flex flex-col rounded-[28px] border border-white/10 bg-white/[0.04] p-6 text-left transition duration-300 hover:-translate-y-2 hover:border-gold/40 hover:bg-white/[0.075]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-sm font-semibold text-gold">
                        {(index + 1).toString().padStart(2, "0")}
                      </div>
                      <h3 className="mt-7 text-2xl font-semibold text-ivory">
                        {category.name}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-muted">
                        A project category shown in the same premium company
                        presentation as the rest of the site.
                      </p>
                      <div className="mt-auto pt-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                        {portfolio.openCategory}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {!loading && currentCategoryKey && (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProjects.map((project, index) => (
                    <button
                      key={`${project.project_name}-${index}`}
                      onClick={() =>
                        navigate(`/project/${index}`, {
                          state: { project, categoryKey: currentCategoryKey },
                        })
                      }
                      className="group flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] text-left transition duration-300 hover:-translate-y-2 hover:border-gold/40 hover:bg-white/[0.075]"
                    >
                      {project.general_photo && (
                        <div className="h-52 shrink-0 overflow-hidden border-b border-white/10">
                          <img
                            src={project.general_photo}
                            alt={project.project_name}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                      <div className="p-6 h-full flex flex-col">
                        <div className="flex items-center justify-between gap-4">
                          <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                            {currentCategoryKey}
                          </div>
                          <div className="text-sm shrink-0 text-ivory/78">
                            {project.price || "Custom"}
                          </div>
                        </div>
                        <h3 className="mt-5 text-2xl font-semibold text-ivory">
                          {getLocalizedValue(
                            language,
                            project.project_name,
                            project.project_name_ru,
                          )}
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-muted">
                          {(
                            getLocalizedValue(
                              language,
                              project.description,
                              project.description_ru,
                            ) || ""
                          ).slice(0, 170) || portfolio.empty}
                        </p>
                        <div className="mt-auto pt-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                          {portfolio.openProject}
                        </div>
                      </div>
                    </button>
                  ))}

                  {!filteredProjects.length && (
                    <div className="text-sm text-muted">{portfolio.empty}</div>
                  )}
                </div>
              )}
            </div>
          </section>

          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

export default CategoriesPage;
