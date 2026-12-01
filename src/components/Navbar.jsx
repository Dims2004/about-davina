import { useEffect, useState } from "react";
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

const MailIcon = () => (
  <svg
    className="h-3.5 w-3.5 text-folderYellow"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    />
  </svg>
);

export default function Navbar({ onEnquire }) {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#hero", label: t.nav.dossier },
    { href: "#about", label: t.nav.journal },
    { href: "#gallery", label: t.nav.clothesline },
    { href: "#street", label: t.nav.street },
    { href: "#exhibitions", label: t.nav.archive, highlight: true },
    { href: "#music", label: t.nav.music },
  ];

  // tutup menu dengan tombol Escape, dan saat layar dibesarkan ke desktop
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleEnquire = () => {
    setOpen(false);
    onEnquire();
  };

  return (
    <header className="pointer-events-none fixed left-1/2 top-3 z-50 w-full max-w-4xl -translate-x-1/2 px-3 sm:top-4 sm:px-4">
      <nav className="pointer-events-auto flex items-center justify-between gap-2 rounded-full border border-stone-700/60 bg-stone-900/90 px-4 py-2 text-stone-200 shadow-2xl backdrop-blur-md sm:px-5 sm:py-2.5">
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:text-folderYellow"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="lg:hidden">{profile.firstName}</span>
          <span className="hidden lg:inline">{profile.fullName}</span>
        </a>

        {/* Link desktop */}
        <div className="hidden items-center gap-2 font-mono text-xs uppercase tracking-wider md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={
                l.highlight
                  ? "rounded-full bg-folderYellow px-2.5 py-1 font-bold text-stone-900 transition-colors hover:bg-yellow-400"
                  : "rounded-full px-2.5 py-1 text-stone-300 transition-colors hover:bg-stone-800 hover:text-white"
              }
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Kanan */}
        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} setLang={setLang} label={t.nav.language} />

          <button
            type="button"
            onClick={onEnquire}
            className="hidden items-center gap-1.5 rounded-full border border-stone-700 bg-stone-800 px-3 py-1 font-mono text-xs tracking-tight transition-colors hover:bg-stone-700 lg:flex"
          >
            <MailIcon />
            <span>{t.nav.enquire}</span>
          </button>

          {/* Hamburger (mobile) */}
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-700 bg-stone-800 text-stone-200 transition-colors hover:bg-stone-700 md:hidden"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" strokeWidth="2" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" strokeWidth="2" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Panel menu mobile */}
      {open && (
        <div
          id="mobile-menu"
          className="pointer-events-auto mt-2 overflow-hidden rounded-3xl border border-stone-700/60 bg-stone-900/95 p-3 shadow-2xl backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col font-mono text-sm uppercase tracking-wider">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 transition-colors ${
                    l.highlight
                      ? "bg-folderYellow font-bold text-stone-900"
                      : "text-stone-200 hover:bg-stone-800"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={handleEnquire}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-stone-700 bg-stone-800 px-4 py-3 font-mono text-sm uppercase tracking-wider text-stone-100 transition-colors hover:bg-stone-700"
          >
            <MailIcon />
            <span>{t.nav.enquire}</span>
          </button>
        </div>
      )}
    </header>
  );
}