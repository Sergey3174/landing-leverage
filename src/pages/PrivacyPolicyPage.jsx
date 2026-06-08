import { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { LanguageContext } from "../components/LanguageContext";
import SiteFooter from "../components/SiteFooter";
import { landingContent } from "../content/landingContent";

const content = {
  en: {
    eyebrow: "Privacy Policy",
    title: "How Leverage handles personal information.",
    intro:
      "This Privacy Policy explains what information we may collect, how we use it, and how we protect communication submitted through the website.",
    sections: [
      {
        title: "1. Information we collect",
        text: "We may collect contact details you provide directly, such as your name, email address, phone number, company details, and any information you send through forms, messengers, or project discussions.",
      },
      {
        title: "2. How we use information",
        text: "We use submitted information to respond to enquiries, discuss projects, prepare proposals, improve communication, and support ongoing client work.",
      },
      {
        title: "3. Sharing of information",
        text: "We do not sell personal information. Data may be shared only with trusted service providers or contractors when it is necessary to deliver communication, maintain the website, or support project execution.",
      },
      {
        title: "4. Data protection",
        text: "We take reasonable technical and organisational measures to protect personal information from unauthorised access, disclosure, misuse, or loss.",
      },
      {
        title: "5. External links and platforms",
        text: "The website may link to third-party platforms such as Telegram or social media. Their privacy practices are governed by their own policies, not this one.",
      },
      {
        title: "6. Your rights",
        text: "You may request access to, correction of, or deletion of your personal information by contacting us using the details listed on this website.",
      },
      {
        title: "7. Policy updates",
        text: "We may update this Privacy Policy from time to time. The latest version published on the website applies from the date it is posted.",
      },
    ],
    contactTitle: "Contact",
    contactText:
      "If you have questions about privacy or data handling, contact Leverage through the email or phone details shown in the footer.",
    back: "Back Home",
  },
  id: {
    eyebrow: "Kebijakan Privasi",
    title: "Cara Leverage menangani informasi pribadi.",
    intro:
      "Kebijakan Privasi ini menjelaskan informasi apa yang dapat kami kumpulkan, bagaimana kami menggunakannya, dan bagaimana kami melindungi komunikasi yang dikirim melalui website.",
    sections: [
      {
        title: "1. Informasi yang kami kumpulkan",
        text: "Kami dapat mengumpulkan detail kontak yang Anda berikan secara langsung, seperti nama, email, nomor telepon, data perusahaan, dan informasi apa pun yang Anda kirim melalui form, messenger, atau diskusi proyek.",
      },
      {
        title: "2. Cara kami menggunakan informasi",
        text: "Kami menggunakan informasi yang dikirim untuk merespons pertanyaan, mendiskusikan proyek, menyiapkan proposal, meningkatkan komunikasi, dan mendukung pekerjaan klien yang sedang berjalan.",
      },
      {
        title: "3. Pembagian informasi",
        text: "Kami tidak menjual informasi pribadi. Data hanya dapat dibagikan kepada penyedia layanan atau kontraktor tepercaya bila diperlukan untuk komunikasi, pemeliharaan website, atau pelaksanaan proyek.",
      },
      {
        title: "4. Perlindungan data",
        text: "Kami mengambil langkah teknis dan organisasi yang wajar untuk melindungi informasi pribadi dari akses tanpa izin, pengungkapan, penyalahgunaan, atau kehilangan.",
      },
      {
        title: "5. Tautan dan platform eksternal",
        text: "Website dapat menautkan ke platform pihak ketiga seperti Telegram atau media sosial. Praktik privasi mereka diatur oleh kebijakan mereka sendiri, bukan kebijakan ini.",
      },
      {
        title: "6. Hak Anda",
        text: "Anda dapat meminta akses, perbaikan, atau penghapusan informasi pribadi Anda dengan menghubungi kami melalui detail kontak yang tercantum di website ini.",
      },
      {
        title: "7. Pembaruan kebijakan",
        text: "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Versi terbaru yang dipublikasikan di website berlaku sejak tanggal diposting.",
      },
    ],
    contactTitle: "Kontak",
    contactText:
      "Jika Anda memiliki pertanyaan tentang privasi atau pengelolaan data, hubungi Leverage melalui email atau nomor telepon yang ditampilkan di footer.",
    back: "Kembali Home",
  },
};

function PrivacyPolicyPage() {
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
            <Header />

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
            <div className="grid gap-4">
              {t.sections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 sm:p-7"
                >
                  <h2 className="text-2xl font-semibold text-ivory">
                    {section.title}
                  </h2>
                  <p className="mt-4 max-w-[980px] text-sm leading-7 text-muted">
                    {section.text}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* <section className="mx-auto w-full max-w-[1280px] border-t border-white/10 px-5 py-12 sm:px-8 lg:px-12">
            <div className="rounded-[30px] border border-gold/20 bg-[linear-gradient(180deg,rgba(216,181,109,0.12),rgba(255,255,255,0.03))] p-6 sm:p-8">
              <div className="text-[11px] uppercase tracking-[0.22em] text-gold">
                {t.contactTitle}
              </div>
              <p className="mt-4 max-w-[760px] text-sm leading-7 text-ivory/82">
                {t.contactText}
              </p>
            </div>
          </section> */}

          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicyPage;
