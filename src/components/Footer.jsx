import { profile } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function Footer() {
  const { t } = useLanguage();
  const f = t.footer;

  return (
    <footer className="border-t border-stone-800 bg-stone-950 px-6 py-12 font-mono text-xs text-stone-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-sm bg-folderYellow" />
          <span className="font-bold tracking-wider text-white">
            {profile.fullName.toUpperCase()} / {f.role}
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-[11px] uppercase tracking-wider">
          <a className="transition-colors hover:text-folderYellow" href="#hero">{f.dossier}</a>
          <a className="transition-colors hover:text-folderYellow" href="#about">{f.journal}</a>
          <a className="transition-colors hover:text-folderYellow" href="#gallery">{f.works}</a>
          <a className="transition-colors hover:text-folderYellow" href="#exhibitions">{f.exhibitions}</a>
        </div>
        <div className="text-[10px] text-stone-500">{f.rights}</div>
      </div>
    </footer>
  );
}