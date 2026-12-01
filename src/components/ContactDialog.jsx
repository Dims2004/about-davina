import { forwardRef } from "react";
import { profile } from "../data/siteData.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const inputClass =
  "w-full rounded border border-stone-300 bg-white px-3 py-2 text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-900";

const ContactDialog = forwardRef(function ContactDialog(_, ref) {
  const { t } = useLanguage();
  const c = t.contact;
  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      className="max-h-[90svh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-stone-700 bg-[#FAF7F0] p-0 text-ink shadow-2xl backdrop:bg-stone-950/80"
    >
      <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900 p-4 px-6 text-stone-100">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider">
          <span className="h-2.5 w-2.5 rounded-full bg-folderYellow" />
          <span>
            {c.header} // {profile.fullName}
          </span>
        </div>
        <button
          type="button"
          onClick={close}
          className="font-mono text-sm text-stone-400 hover:text-white"
        >
          {c.close}
        </button>
      </div>

      <form method="dialog" className="space-y-4 p-6 font-mono text-xs sm:p-8">
        <div>
          <label className="mb-1 block font-bold uppercase text-stone-700">{c.name}</label>
          <input className={inputClass} placeholder={c.namePlaceholder} required type="text" />
        </div>
        <div>
          <label className="mb-1 block font-bold uppercase text-stone-700">{c.email}</label>
          <input className={inputClass} placeholder={c.emailPlaceholder} required type="email" />
        </div>
        <div>
          <label className="mb-1 block font-bold uppercase text-stone-700">{c.type}</label>
          <select className={inputClass}>
            {c.types.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block font-bold uppercase text-stone-700">{c.message}</label>
          <textarea className={inputClass} rows={3} placeholder={c.messagePlaceholder} />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={close}
            className="rounded border border-stone-300 px-4 py-2 transition-colors hover:bg-stone-200"
          >
            {c.cancel}
          </button>
          <button
            type="submit"
            className="rounded bg-stone-950 px-5 py-2 font-bold text-white transition-colors hover:bg-stone-800"
          >
            {c.send}
          </button>
        </div>
      </form>
    </dialog>
  );
});

export default ContactDialog;
