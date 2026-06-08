import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Masonry from "react-masonry-css";
import Header from "../components/Header";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { landingContent } from "../content/landingContent";
import { getEmbedLink } from "../utils/getEmbedLink";

const breakpointColumnsObj = {
  default: 2,
  900: 1,
};

function getLocalizedValue(language, primaryValue, russianValue) {
  if (language === "ru") {
    return russianValue || primaryValue;
  }

  return primaryValue;
}

function ProjectPage() {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { state } = useLocation();
  const [project, setProject] = useState(null);
  const locale = landingContent[language] || landingContent.en;
  const { shared, portfolio } = locale;

  useEffect(() => {
    if (state?.project) {
      setProject(state.project);
      localStorage.setItem("project", JSON.stringify(state.project));
      return;
    }

    const stored = localStorage.getItem("project");
    if (stored) {
      setProject(JSON.parse(stored));
      return;
    }

    navigate("/categories-page", { replace: true });
  }, [navigate, state]);

  if (!project) {
    return null;
  }

  const embedLink = project.link ? getEmbedLink(project.link) : "";

  return (
    <div className="premium-shell pb-10">
      <div className="premium-backdrop">
        <div className="premium-glow premium-glow-left" />
        <div className="premium-glow premium-glow-right" />
      </div>

      <div className="relative w-full px-0 py-0">
        <div className="glass-panel overflow-hidden rounded-none border-x-0 border-t-0">
          <section className="mx-auto w-full max-w-[1280px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
            <Header activeKey="portfolio" />

            <button
              className="premium-button mt-8 border border-white/10 bg-white/[0.04] text-ivory hover:border-gold/40 hover:text-gold"
              onClick={() =>
                navigate("/categories-page", {
                  state: { categoryKey: project.category },
                })
              }
            >
              {portfolio.backToCategories}
            </button>

            <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div className=" flex flex-col h-full">
                <div>
                  <div className="inline-flex rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                    {portfolio.detailCategory}:{" "}
                    {getLocalizedValue(
                      language,
                      project.category,
                      project.category_ru,
                    )}
                  </div>
                </div>
                <h1 className="mt-7 font-display text-[3rem] leading-[0.94] text-ivory sm:text-[2.25rem] lg:text-[3rem]">
                  {getLocalizedValue(
                    language,
                    project.project_name,
                    project.project_name_ru,
                  )}
                </h1>
                <p className="section-text mt-6 ">
                  {getLocalizedValue(
                    language,
                    project.description,
                    project.description_ru,
                  )}
                </p>

                <div className="mt-8 lg:mt-auto pt-4 grid gap-4 lg:max-w-[560px] sm:grid-cols-[0.9fr_1.1fr] sm:items-stretch">
                  <article className="flex  flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                      {portfolio.detailPrice}
                    </div>
                    <div className="mt-5 font-display text-4xl leading-none text-ivory">
                      {project.price || "Custom"}
                    </div>
                  </article>

                  <div className="flex  flex-col justify-between rounded-[24px] border border-gold/20 bg-[linear-gradient(180deg,rgba(216,181,109,0.12),rgba(255,255,255,0.04))] p-5">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                      Start a similar case
                    </div>
                    <a
                      href="https://t.me/leverageindogroup_bot"
                      target="_blank"
                      rel="noreferrer"
                      className="premium-button mt-5 w-full bg-gold text-graphite hover:bg-ivory sm:w-auto sm:self-start"
                    >
                      {portfolio.detailCta}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4 h-full justify-between">
                <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#181b18,#0f1110)] p-3">
                  {project.general_photo ? (
                    <div className="overflow-hidden rounded-[26px] border border-white/10">
                      <img
                        src={project.general_photo}
                        alt={project.project_name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex min-h-[360px] items-center justify-center rounded-[26px] bg-white/[0.04] text-[11px] uppercase tracking-[0.22em] text-muted">
                      {portfolio.previewMissing}
                    </div>
                  )}
                </div>

                {embedLink && (
                  <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,#181b18,#0f1110)] p-3">
                    <div className="aspect-video overflow-hidden rounded-[26px] border border-white/10 bg-black">
                      <iframe
                        className="h-full w-full"
                        src={embedLink}
                        title={`${project.project_name} video`}
                        allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-10 sm:px-8 lg:px-12">
            <div className="mb-8 max-w-[760px]">
              <p className="section-eyebrow">{portfolio.detailGallery}</p>
              <p className="section-text mt-5">
                This case page keeps the same visual language as the company
                website while presenting project media in a clean editorial
                layout.
              </p>
            </div>

            {project.gallery?.length > 0 ? (
              <Masonry
                breakpointCols={breakpointColumnsObj}
                className="flex gap-5"
                columnClassName="space-y-5"
              >
                {project.gallery.map((src, index) => (
                  <div
                    key={`${src}-${index}`}
                    className="overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04]"
                  >
                    <img
                      src={src}
                      alt={`project-img-${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </Masonry>
            ) : (
              <div className="text-sm text-muted">{portfolio.noGallery}</div>
            )}
          </section>

          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

export default ProjectPage;
