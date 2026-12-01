import { venueMeta, images, profile } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Exhibitions() {
  const { t } = useLanguage();
  const e = t.exhibitions;

  return (
    <section
      id="exhibitions"
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center py-24"
      style={{ backgroundImage: `url('${images.exhibitions}')` }}
    >
      <div className="absolute inset-0 bg-[#E8E2D7]/85 backdrop-blur-[1px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="mx-auto mb-16 max-w-xl text-center">
          <span className="mb-2 block font-script text-5xl text-stone-900 sm:text-7xl">
            {e.heading}
          </span>
          <p className="font-mono text-xs uppercase tracking-widest text-stone-700 sm:text-sm">
            {e.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
          {/* Mesin tik */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-800 bg-stone-900 p-6 text-stone-100 shadow-2xl md:col-span-4">
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-stone-800 pb-3">
                <span className="font-mono text-xs tracking-wider text-stone-400">
                  {e.hardware}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <div className="mb-6 space-y-3 rounded bg-[#FAF6EE] p-4 font-mono text-xs leading-relaxed text-stone-900 shadow-inner sm:text-sm">
                <div className="border-b border-stone-300 pb-2 text-[11px] font-bold uppercase tracking-wider text-stone-600">
                  {e.dispatch}: {profile.year}
                </div>
                <p>"{e.quote}"</p>
                <p className="text-[10px] italic text-stone-500">{e.typedBy}</p>
              </div>
            </div>
            <div className="rounded-lg border border-stone-700 bg-stone-800/80 p-3 text-center font-mono text-[11px] text-stone-300">
              <span className="text-folderYellow">{e.registry}</span>
              {e.registryText}
            </div>
          </div>

          {/* Venue */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:col-span-8">
            {e.venues.map((v, i) => (
              <div
                key={v.name}
                className="tilt-card flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 shadow-polaroid"
              >
                <div>
                  <div className="mb-4 h-44 overflow-hidden rounded bg-stone-100">
                    <img
                      alt={`${e.venueAltPrefix} ${v.name}`}
                      src={venueMeta[i].image}
                      className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <h3 className="mb-2 font-mono text-lg font-bold text-stone-900">{v.name}</h3>
                  <p className="mb-4 font-mono text-xs leading-relaxed text-stone-700">
                    {e.venueText}
                  </p>
                </div>
                <div className="flex justify-between gap-2 border-t border-stone-100 pt-3 font-mono text-[10px] text-stone-500">
                  <span>{v.city}</span>
                  <span className={`text-right font-bold ${venueMeta[i].statusClass}`}>
                    {v.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}