import { useId } from "react";
import { Info, Languages, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { setState, useApp } from "@/lib/store";
import { useT } from "@/lib/i18n";

const BODY =
  "M13 11.5 22 5.5V38.5C22 45.8 27 50.8 34.5 50.8C42 50.8 47 45.5 47 38.5C47 32.5 43.5 29 42.5 24C41.2 17 44.5 9 52 3C51.5 10.5 54 15.5 56.5 20.5C59.3 26 61.5 31 61.5 37.5C61.5 51 50.5 61 35.5 61C21.5 61 13 52 13 39ZM4 17.5H35.5L31.3 25.5H4Z";
const COIN =
  "M34.5 29.2A8.4 8.4 0 1 0 34.5 46A8.4 8.4 0 1 0 34.5 29.2ZM34.5 32.3 37.9 37.6 34.5 42.9 31.1 37.6Z";

/** The t that burns around a coin: brand blues and greens by day, Pale Ember stone and ember by night. */
export function Logo({ className = "h-8 w-8" }: { className?: string }) {
  // Unique ids: a gradient inside a hidden copy of the logo would not paint the visible one.
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} gradientUnits="userSpaceOnUse" x1="44" y1="4" x2="30" y2="60">
          <stop offset="0" stopColor="#4ADDE4" />
          <stop offset=".45" stopColor="#2AA9D6" />
          <stop offset="1" stopColor="#0F6CC8" />
        </linearGradient>
        <linearGradient id={`${id}b`} gradientUnits="userSpaceOnUse" x1="38" y1="16" x2="38" y2="52">
          <stop offset="0" stopColor="#3FDDC0" />
          <stop offset="1" stopColor="#05A08C" />
        </linearGradient>
        <linearGradient id={`${id}c`} gradientUnits="userSpaceOnUse" x1="8" y1="30" x2="60" y2="22">
          <stop offset="0" stopColor="#F7F6F3" />
          <stop offset=".42" stopColor="#D7D6D3" />
          <stop offset=".72" stopColor="#DCA27A" />
          <stop offset="1" stopColor="#B06B3C" />
        </linearGradient>
        <linearGradient id={`${id}d`} gradientUnits="userSpaceOnUse" x1="38" y1="26" x2="38" y2="46">
          <stop offset="0" stopColor="#DCA27A" />
          <stop offset="1" stopColor="#B06B3C" />
        </linearGradient>
      </defs>
      <g className="dark:hidden">
        <path d={BODY} fill={`url(#${id}a)`} />
        <path d={COIN} fill={`url(#${id}b)`} fillRule="evenodd" />
      </g>
      <g className="hidden dark:block">
        <path d={BODY} fill={`url(#${id}c)`} />
        <path d={COIN} fill={`url(#${id}d)`} fillRule="evenodd" />
      </g>
    </svg>
  );
}

export function TopIcons() {
  const { lang, theme } = useApp();
  const t = useT();
  const btn = "grid h-8 w-8 place-items-center rounded-md text-primary transition hover:bg-accent";
  return (
    <div className="flex items-center gap-1">
      <button aria-label="Info" className={btn} onClick={() => toast(t.info)}>
        <Info className="h-5 w-5" strokeWidth={2.5} />
      </button>
      <button
        aria-label="Language"
        className={btn}
        onClick={() => setState(() => ({ lang: lang === "es" ? "en" : "es" }))}
      >
        <Languages className="h-5 w-5" strokeWidth={2.5} />
      </button>
      <button
        aria-label="Theme"
        className={btn}
        onClick={() => setState(() => ({ theme: theme === "dark" ? "light" : "dark" }))}
      >
        {theme === "dark" ? <Sun className="h-5 w-5" strokeWidth={2.5} /> : <Moon className="h-5 w-5 fill-current" />}
      </button>
    </div>
  );
}

export function GoogleG() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
  );
}
