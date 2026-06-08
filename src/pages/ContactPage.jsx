import { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { landingContent } from "../content/landingContent";

const content = {
  en: {
    eyebrow: "Contact",
    title: "Let’s talk about your next digital project.",
    intro:
      "Use the contact details below to discuss a website, product interface, redesign, or a custom digital build for your company.",
    back: "Back Home",
    cards: [
      {
        label: "Email",
        value: "hello@leverageindo.group",
        href: "mailto:hello@leverageindo.group",
        note: "For project briefs, partnerships, and general enquiries.",
      },
      {
        label: "Phone",
        value: "+62 813 8590 7805",
        href: "tel:+6281385907805",
        note: "For direct contact and quick project coordination.",
      },
      {
        label: "Telegram",
        value: "@leverageindogroup_bot",
        href: "https://t.me/leverageindogroup_bot",
        note: "Fastest way to start the conversation.",
      },
      {
        label: "Address",
        value: "Jl. Sunset Road No. 88, Bali",
        href: "https://maps.google.com/?q=Jl.+Sunset+Road+No.+88,+Bali",
        note: "Mock office address for the current company presentation.",
      },
    ],
    ctaTitle: "Need a quote or project estimate?",
    ctaText:
      "Send a short brief with your goals, scope, and timing. We can respond with next steps and a suitable format for collaboration.",
    ctaButton: "Open Telegram",
  },
  id: {
    eyebrow: "Kontak",
    title: "Mari bahas proyek digital Anda berikutnya.",
    intro:
      "Gunakan detail kontak di bawah ini untuk mendiskusikan website, interface produk, redesign, atau pengembangan digital kustom untuk perusahaan Anda.",
    back: "Kembali Home",
    cards: [
      {
        label: "Email",
        value: "hello@leverageindo.group",
        href: "mailto:hello@leverageindo.group",
        note: "Untuk brief proyek, partnership, dan pertanyaan umum.",
      },
      {
        label: "Telepon",
        value: "+62 813 8590 7805",
        href: "tel:+6281385907805",
        note: "Untuk komunikasi langsung dan koordinasi proyek cepat.",
      },
      {
        label: "Telegram",
        value: "@leverageindogroup_bot",
        href: "https://t.me/leverageindogroup_bot",
        note: "Cara tercepat untuk memulai percakapan.",
      },
      {
        label: "Alamat",
        value: "Jl. Sunset Road No. 88, Bali",
        href: "https://maps.google.com/?q=Jl.+Sunset+Road+No.+88,+Bali",
        note: "Alamat kantor mock untuk presentasi perusahaan saat ini.",
      },
    ],
    ctaTitle: "Butuh estimasi atau penawaran proyek?",
    ctaText:
      "Kirim brief singkat dengan tujuan, scope, dan timing Anda. Kami bisa membalas dengan langkah berikutnya dan format kerja sama yang cocok.",
    ctaButton: "Buka Telegram",
  },
  ru: {
    eyebrow: "Contacts",
    title: "Let’s talk about your next digital project.",
    intro:
      "Use the contact details below to discuss a website, product interface, redesign, or a custom digital build for your company.",
    back: "Back Home",
    cards: [
      {
        label: "Email",
        value: "hello@leverageindo.group",
        href: "mailto:hello@leverageindo.group",
        note: "For project briefs, partnerships, and general enquiries.",
      },
      {
        label: "Phone",
        value: "+62 813 8590 7805",
        href: "tel:+6281385907805",
        note: "For direct contact and quick project coordination.",
      },
      {
        label: "Telegram",
        value: "@leverageindogroup_bot",
        href: "https://t.me/leverageindogroup_bot",
        note: "Fastest way to start the conversation.",
      },
      {
        label: "Address",
        value: "Jl. Sunset Road No. 88, Bali",
        href: "https://maps.google.com/?q=Jl.+Sunset+Road+No.+88,+Bali",
        note: "Mock office address for the current company presentation.",
      },
    ],
    ctaTitle: "Need a quote or project estimate?",
    ctaText:
      "Send a short brief with your goals, scope, and timing. We can respond with next steps and a suitable format for collaboration.",
    ctaButton: "Open Telegram",
  },
};

function ContactPage() {
  const { language } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const locale = landingContent[language] || landingContent.en;
  const { shared } = locale;
  const t = content[language] || content.en;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="premium-shell">
      <div className="premium-backdrop">
        <div className="premium-glow premium-glow-left" />
        <div className="premium-glow premium-glow-right" />
      </div>

      <div className="relative w-full px-0 py-0">
        <div className="glass-panel overflow-hidden rounded-none border-x-0 border-t-0">
          <section className="mx-auto w-full max-w-[1280px] px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10">
            <Header activeKey="contact" />

            <div className="mt-12 max-w-[920px]">
              <div className="inline-flex rounded-full border border-gold/20 bg-gold/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
                {t.eyebrow}
              </div>
              <h1 className="mt-7 max-w-[820px] font-display text-[3rem] leading-[0.96] text-ivory sm:text-[4rem] lg:text-[4.6rem]">
                {t.title}
              </h1>
              <p className="section-text mt-6 max-w-[760px]">{t.intro}</p>

              <div className="mt-8">
                <button
                  onClick={() => navigate("/")}
                  className="premium-button border border-white/10 bg-white/[0.04] text-ivory hover:border-gold/40 hover:text-gold"
                >
                  {t.back}
                </button>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
            <div className="grid gap-4 sm:grid-cols-2">
              {t.cards.map((item, index) => (
                <article
                  key={item.label}
                  className={`rounded-[28px] border p-6 sm:p-7 ${
                    index === 0 || index === 2
                      ? "border-gold/20 bg-[linear-gradient(180deg,rgba(216,181,109,0.12),rgba(255,255,255,0.03))]"
                      : "border-white/10 bg-white/[0.04]"
                  }`}
                >
                  <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    {item.label}
                  </div>
                  <a
                    href={item.href}
                    target={
                      item.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      item.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="mt-5 block text-2xl font-semibold leading-tight text-ivory transition hover:text-gold"
                  >
                    {item.value}
                  </a>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
            <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                {t.ctaTitle}
              </div>
              <p className="mt-4 max-w-[760px] text-sm leading-7 text-ivory/82">
                {t.ctaText}
              </p>
              <a
                href="https://t.me/leverageindogroup_bot"
                target="_blank"
                rel="noreferrer"
                className="premium-button mt-6 bg-gold text-graphite hover:bg-ivory"
              >
                {t.ctaButton}
              </a>
            </div>
          </section>

          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
