import { streetShotsMeta, images } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Street() {
  const { t } = useLanguage();
  const s = t.street;

  return (
    <section
      id="street"
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center py-24"
      style={{ backgroundImage: `url('${images.street}')` }}
    >
      <div className="absolute inset-0 bg-[#F4EFE6]/80 backdrop-brightness-[0.98]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Kiri */}
          <div className="relative rounded-2xl border border-stone-300 bg-[#EDE7DA] p-6 shadow-paper sm:p-12 lg:col-span-5">
            <div className="pointer-events-none absolute -left-4 -top-10 z-20 h-28 w-12 -rotate-12 rounded-full border-[6px] border-stone-400 bg-transparent shadow-lg" />

            <div className="mb-8 flex items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-widest text-stone-700">
                {s.sampleWorks}
              </span>
              <span className="font-mono text-lg text-stone-900">→</span>
            </div>

            <<h2 className="mb-8 font-mono text-4xl font-bold uppercase leading-none tracking-tight text-stone-950 min-[400px]:text-5xl sm:text-7xl lg:text-6xl xl:text-[5.5rem]">
              {s.titleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>

            <p className="border-t border-stone-400 pt-6 font-mono text-xs leading-relaxed text-stone-800 sm:text-sm">
              {s.description}
            </p>

            <div className="mt-8 flex w-fit items-center gap-3 rounded-xl border border-stone-300 bg-white/70 p-3">
              <div className="h-6 w-6 flex-shrink-0 rounded-full border border-stone-200 bg-gradient-to-tr from-stone-300 via-white to-stone-200 shadow-md" />
              <span className="font-mono text-xs text-stone-700">{s.badge}</span>
            </div>
          </div>

          {/* Kanan */}
          <div className="space-y-6 lg:col-span-7">
            {s.shots.map((shot, i) => (
              <div
                key={shot.right}
                className="group relative cursor-pointer overflow-hidden rounded-xl bg-white p-3 shadow-xl sm:p-4"
              >
                <div className={`w-full overflow-hidden rounded ${streetShotsMeta[i].heightClass}`}>
                  <img
                    alt={shot.alt}
                    src={streetShotsMeta[i].image}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 font-mono text-xs text-stone-700">
                  <span>{shot.left}</span>
                  <span className="font-bold">{shot.right}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
