import { images } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function About() {
  const { t } = useLanguage();
  const about = t.about;

  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center py-24"
      style={{ backgroundImage: `url('${images.about}')` }}
    >
      <div className="absolute inset-0 bg-stone-900/15 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="relative mx-auto grid min-h-[620px] max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-[#E5DECD] bg-[#F8F5EE] shadow-binder md:grid-cols-12">
          {/* Halaman kiri */}
          <div className="relative flex flex-col items-center justify-center border-b border-stone-300 bg-stone-100/50 p-6 sm:p-10 md:col-span-6 md:border-b-0 md:border-r">
            <div className="washi-tape absolute -top-2 left-1/3 z-10 h-6 w-32 -rotate-3" />
            <div className="relative h-[340px] w-full overflow-hidden rounded-lg bg-white p-3 shadow-polaroid sm:h-[480px]">
              <img
                alt={about.photoAlt}
                src={images.aboutPhoto}
                className="h-full w-full rounded object-cover object-left"
              />
              <div className="absolute bottom-5 left-5 rounded border border-stone-200 bg-white/90 px-3 py-1 font-mono text-[11px] backdrop-blur-sm">
                {about.photoCaption}
              </div>
            </div>
          </div>

          {/* Lubang binder */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-20 hidden -translate-x-1/2 flex-col justify-around py-8 md:flex">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 w-4 rounded-full border border-stone-400 bg-stone-800 shadow-inner" />
            ))}
          </div>

          {/* Halaman kanan */}
          <div className="notebook-lines flex flex-col justify-between p-6 sm:p-10 md:col-span-6 md:p-12">
            <div>
              <div className="mb-8 flex items-center justify-between border-b-2 border-stone-800/10 pb-3">
                <div className="inline-block rounded-full border-2 border-stone-900 bg-white px-6 py-1.5 font-mono text-sm font-bold uppercase tracking-widest shadow-sm sm:text-base">
                  {about.title}
                </div>
                <div className="flex h-9 w-12 -rotate-3 items-center justify-center rounded-b rounded-t-md border border-yellow-500 bg-folderYellow shadow-sm">
                  <div className="h-2 w-5 rounded-sm bg-yellow-600/40" />
                </div>
              </div>

              <div className="space-y-6 font-mono text-xs text-stone-900 sm:text-sm md:text-base">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-stone-300 pt-8">
              <span className="font-mono text-xs uppercase tracking-wider text-stone-600">
                {about.entry}
              </span>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase text-stone-900 transition-transform hover:translate-x-1.5"
              >
                <span>{about.viewGallery}</span>
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
