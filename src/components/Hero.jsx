import { profile, images } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cover bg-center pb-12 pt-24 sm:pb-16 sm:pt-20"
      style={{ backgroundImage: `url('${images.hero}')` }}
    >
      <div className="absolute inset-0 bg-stone-900/20 backdrop-brightness-[0.96]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
        {/* Meta atas */}
        <div className="mb-8 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-stone-900 sm:mb-6 sm:text-xs sm:tracking-widest md:text-sm">
          <div className="flex items-center gap-2 rounded border border-stone-300 bg-white/80 px-2.5 py-1 shadow-sm backdrop-blur-sm sm:px-3">
            <span className="h-2 w-2 flex-shrink-0 rounded-full bg-rose-500" />
            <span>
              {profile.fullName} / {t.hero.archiveLabel} {profile.year}
            </span>
          </div>
          <div className="hidden rounded border border-stone-300 bg-white/80 px-3 py-1 text-stone-800 shadow-sm backdrop-blur-sm sm:block">
            <span>{t.hero.volume}</span>
          </div>
        </div>

        {/* Folder manila */}
        <div className="tilt-card relative mx-auto max-w-4xl -rotate-[0.5deg] rounded-2xl border border-[#D5BA7C] bg-[#ECD5A5] p-5 shadow-paper sm:p-10 md:p-14">
          {/* Tab folder */}
          <div className="absolute -top-7 left-8 flex h-8 w-40 items-center justify-center rounded-t-xl border-l border-r border-t border-[#D5BA7C] bg-[#ECD5A5] font-mono text-[10px] uppercase tracking-widest text-stone-700 shadow-sm sm:left-12 sm:w-44">
            <span>REF: DA-8849-MIXED</span>
          </div>

          {/* Strip EKG */}
          <div className="mb-6 flex w-full items-center justify-center rounded border border-[#CE645D]/40 bg-[#E58079]/30 px-3 py-1.5 font-mono text-[10px] text-stone-800 sm:mb-8 sm:justify-between">
            <div className="hidden gap-4 sm:flex">
              <span>P: 54</span>
              <span>QRS: 61</span>
              <span>INT: 42</span>
            </div>
            <span className="font-semibold uppercase tracking-widest text-[#8C231C]">
              NORMALES EKG // 5.62
            </span>
            <span className="hidden md:inline">HP VIEW PERIOD 100MM/S</span>
          </div>

          {/* Foto potret + paperclip:
              mobile     = berada di alur halaman, di tengah
              sm ke atas = menempel di pojok kanan atas folder */}
          <div className="group relative z-20 mx-auto mb-8 w-36 rotate-3 cursor-pointer rounded-sm border border-stone-200 bg-white p-2.5 shadow-2xl transition-transform hover:scale-105 sm:absolute sm:-right-8 sm:-top-8 sm:mx-0 sm:mb-0 sm:w-48 sm:rotate-6">
            <div className="metallic-clip pointer-events-none absolute -top-4 right-8 z-30 h-12 w-5 -rotate-12 bg-transparent" />
            <div className="mb-1 border-b border-stone-200 bg-stone-100 p-1">
              <div className="h-40 w-full overflow-hidden bg-stone-900 sm:h-48">
                <img
                  alt={t.hero.portraitAlt}
                  src={images.portrait}
                  className="h-full w-full object-cover object-right-top contrast-125 grayscale transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </div>
            <p className="text-center font-hand text-sm text-stone-700">
              {t.hero.portraitCaption}
            </p>
          </div>

          {/* Konten utama */}
          <div className="max-w-2xl">
            <div className="mb-5 space-y-0.5 sm:mb-6">
              <span className="block font-script text-6xl leading-tight text-stone-900 drop-shadow-sm sm:text-7xl md:text-8xl">
                {profile.firstName}
              </span>
              <h1
                className="-mt-3 whitespace-nowrap font-sans font-extrabold uppercase tracking-tight text-stone-950 sm:-mt-4"
                style={{ fontSize: "clamp(2.25rem, 11vw, 5.5rem)" }}
              >
                {profile.lastName}
              </h1>
            </div>

            <p className="max-w-xl border-l-2 border-stone-800/40 py-1 pl-4 font-mono text-xs leading-relaxed text-stone-800 sm:pr-24 sm:text-sm md:text-base">
              {t.hero.intro}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#about"
                className="flex items-center justify-center gap-2 rounded-lg bg-stone-950 px-5 py-3 font-mono text-xs uppercase tracking-wider text-stone-100 shadow-md transition-all hover:bg-stone-800 sm:py-2.5"
              >
                <span>{t.hero.readJournal}</span>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </a>
              <a
                href="#gallery"
                className="rounded-lg border border-stone-300 bg-stone-100/80 px-5 py-3 text-center font-mono text-xs uppercase tracking-wider text-stone-900 shadow-sm transition-all hover:bg-white sm:py-2.5"
              >
                {t.hero.viewWorks}
              </a>
            </div>
          </div>

          {/* Bar bawah */}
          <div className="mt-10 flex flex-col items-start gap-2 border-t border-stone-800/20 pt-4 font-mono text-[10px] text-stone-600 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <span>{t.hero.location}</span>
            <span className="rounded border border-[#CE645D]/30 bg-[#CE645D]/20 px-2 py-0.5 font-bold uppercase text-[#8C231C]">
              {t.hero.verified}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
