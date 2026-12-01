import { profile } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

function LanguageSwitch({ lang, setLang, label }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-full border border-stone-700 bg-stone-800 p-0.5 font-mono text-[11px] font-bold"
    >
      {["en", "id"].map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLang(code)}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
              active
                ? "bg-white text-stone-900"
                : "text-stone-300 hover:text-white"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}

export default function Navbar({ onEnquire }) {
  const { t, lang, setLang } = useLanguage();

  const links = [
    { href: "#hero", label: t.nav.dossier },
    { href: "#about", label: t.nav.journal },
    { href: "#gallery", label: t.nav.clothesline },
    { href: "#street", label: t.nav.street },
  ];

  return (
    <header className="pointer-events-none fixed left-1/2 top-4 z-50 w-full max-w-4xl -translate-x-1/2 px-4">
      <nav className="pointer-events-auto flex items-center justify-between gap-2 rounded-full border border-stone-700/60 bg-stone-900/90 px-4 py-2.5 text-stone-200 shadow-2xl backdrop-blur-md sm:px-5">
        <a
          href="#hero"
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:text-folderYellow"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="hidden sm:inline">{profile.fullName}</span>
        </a>

        <div className="flex items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider sm:gap-2 sm:text-xs">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-2 py-1 text-stone-300 transition-colors hover:bg-stone-800 hover:text-white sm:px-2.5"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#exhibitions"
            className="rounded-full bg-folderYellow px-2 py-1 font-bold text-stone-900 transition-colors hover:bg-yellow-400 sm:px-2.5"
          >
            {t.nav.archive}
          </a>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} setLang={setLang} label={t.nav.language} />
          <button
            type="button"
            onClick={onEnquire}
            className="hidden items-center gap-1.5 rounded-full border border-stone-700 bg-stone-800 px-3 py-1 font-mono text-xs tracking-tight transition-colors hover:bg-stone-700 md:flex"
          >
            <svg
              className="h-3.5 w-3.5 text-folderYellow"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <span>{t.nav.enquire}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}