import { galleryImages, images } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const rotations = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

function Clothespin() {
  return (
    <div className="absolute -top-7 left-1/2 z-30 flex h-14 w-6 -translate-x-1/2 flex-col items-center justify-between rounded-sm border border-[#9E623B] bg-[#D39B75] py-1 shadow-clothespin">
      <div className="h-1 w-4 rounded-full bg-[#804822]" />
      <div className="h-3 w-3.5 rounded-full border border-stone-500 bg-stone-400/80" />
    </div>
  );
}

function Card({ item, image, index }) {
  return (
    <article className="group relative mr-6 w-60 flex-shrink-0 sm:mr-12 sm:w-72 md:w-80">
      <Clothespin />
      <div
        className={`transform cursor-pointer rounded-sm bg-white p-3 shadow-polaroid transition-all duration-300 group-hover:z-30 group-hover:rotate-0 group-hover:scale-105 ${
          rotations[index % rotations.length]
        }`}
      >
        <div className="h-72 overflow-hidden bg-stone-900 sm:h-96">
          <img
            alt={item.alt}
            src={image}
            loading="lazy"
            draggable="false"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-3 font-mono">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-stone-900">{item.title}</span>
            <span className="text-right text-stone-500">{item.tag}</span>
          </div>
          <p className="mt-1 text-[11px] text-stone-600">{item.desc}</p>
        </div>
      </div>
    </article>
  );
}

export default function Gallery() {
  const { t } = useLanguage();
  const g = t.gallery;

  // makin banyak foto, durasi makin panjang supaya kecepatan tetap nyaman
  const duration = Math.max(25, g.items.length * 8);

  return (
    <section
      id="gallery"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-cover bg-center py-24"
      style={{ backgroundImage: `url('${images.gallery}')` }}
    >
      <div className="absolute inset-0 bg-stone-950/25" />

      <div className="relative z-10 w-full">
        <div className="mx-auto mb-12 flex max-w-7xl items-center justify-between px-4 sm:px-8">
          <div className="rounded-lg border border-stone-300 bg-white/90 px-3 py-2 font-mono text-[10px] uppercase tracking-wider shadow-sm backdrop-blur-md sm:px-4 sm:text-xs sm:tracking-widest">
            {g.selection} 01-{String(g.items.length).padStart(2, "0")}
          </div>
          <div className="hidden text-right font-mono text-xs tracking-wider text-stone-800 sm:block">
            {g.suspended}
          </div>
        </div>

        {/* Eskalator foto */}
        <div className="marquee relative overflow-hidden pb-12">
          <div className="rope-line absolute left-0 right-0 top-9 z-10" />

          <div
            className="marquee-track relative z-20 flex w-max pt-14"
            style={{ animationDuration: `${duration}s` }}
          >
            {/* set 1 dan set 2 (duplikat) agar loop mulus */}
            {[0, 1].map((copy) =>
              g.items.map((item, i) => (
                <div key={`${copy}-${i}`} aria-hidden={copy === 1}>
                  <Card item={item} image={galleryImages[i]} index={i} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-12 px-4 text-center">
          <h2 className="flex flex-wrap items-center justify-center gap-3 font-sans text-4xl font-black uppercase tracking-tighter text-stone-950 sm:gap-6 sm:text-6xl md:text-7xl lg:text-8xl">
            <span>{g.sampleWord}</span>
            <span className="inline-block translate-y-1 font-mono text-3xl sm:text-5xl">→</span>
            <span>{g.worksWord}</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
