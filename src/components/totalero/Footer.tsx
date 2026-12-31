import { useT } from "@/lib/i18n";
import { Num } from "@/components/totalero/Num";

const base = import.meta.env.BASE_URL;
export const PRIVACY_URL = `${base}privacidad/`;
const LEGAL_URL = `${base}legal/`;
const SOURCE_URL = "https://github.com/Pale-Ember-Studios/totalero";

function PaleEmberMark() {
  return (
    <svg viewBox="0 0 100 100" className="h-8 w-8 shrink-0" aria-hidden="true">
      <path className="fill-[#83898C] dark:fill-[#F7F6F3]" d="M46 22 22 47 40 53Z" />
      <path className="fill-[#3F4A52] dark:fill-[#ACAFAF]" d="M22 47 28 78 44 92 40 53Z" />
      <path className="fill-[#60696E] dark:fill-[#D7D6D3]" d="M46 22 68 36 78 60 58 54ZM66 14 71 19 66 25 61 19Z" />
      <path className="fill-[#242A2F] dark:fill-[#83898C]" d="M78 60 66 84 44 92 58 54Z" />
      <path fill="#B06B3C" d="M46 22 58 54 44 92 40 53ZM77 4 80 7.5 77 11 74 7.5Z" />
      <path fill="#DCC1AD" d="M47.5 42 53 55 45.5 76 44 54Z" />
    </svg>
  );
}

/** Studio, notices and credits. Same layout as EmberXDeals so both read as one family. */
export function Footer({ className = "" }: { className?: string }) {
  const t = useT();
  const link = "rounded-sm text-foreground underline underline-offset-2 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <footer className={`border-t bg-card text-xs leading-relaxed text-muted-foreground ${className}`}>
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-7 lg:flex-row lg:items-center lg:gap-8">
        <div className="flex shrink-0 items-center gap-2.5">
          <PaleEmberMark />
          <div className="space-y-1">
            <a href="https://paleemberstudios.com" className="block w-fit rounded-sm text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {t.projectBy} <span className="font-semibold">Pale Ember Studios</span>
            </a>
            <nav aria-label={t.notices} className="flex flex-wrap gap-x-5 gap-y-1">
              <a href={PRIVACY_URL} className={link}>{t.privacyNotice}</a>
              <a href={LEGAL_URL} className={link}>{t.legalNotice}</a>
              <a href={SOURCE_URL} className={link}>{t.sourceCode}</a>
            </nav>
          </div>
        </div>
        <p className="min-w-0 lg:flex-1"><Num>{t.footer}</Num></p>
      </div>
    </footer>
  );
}
