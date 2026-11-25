"use client";

import { useEffect, useState } from "react";
import { Logo } from "./ui";
import { LIVE_CHAPTERS } from "@/content/case";
import { CHAPTER_ICONS, useActiveChapter } from "./case/ChapterNav";

/* Three zones: brand left, the eight chapter names centred, the prototype
   pill right. Below md the centre collapses to one small icon per chapter,
   with a label that pops up on tap. The bar stays one row and 50px tall,
   because every sticky card deck on the page assumes that height. */

const CHAPTER_IDS = LIVE_CHAPTERS.map((c) => c.id);

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active] = useActiveChapter(CHAPTER_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[90] text-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_10px_30px_rgba(0,0,0,.35)]" : ""
      }`}
      style={{
        background: "rgba(13,24,39,.94)",
        backdropFilter: "blur(14px) saturate(160%)",
        WebkitBackdropFilter: "blur(14px) saturate(160%)",
      }}
    >
      <nav className="mx-auto grid min-h-[50px] max-w-[1240px] grid-cols-[auto_1fr_auto] items-center gap-2 px-3 py-2 sm:px-5">
        {/* brand, always top left */}
        <a href="#top" className="flex items-center gap-1.5 text-white">
          <Logo size={22} />
          {/* eight icons plus the pill need the width on small phones, and eight names need it on small laptops */}
          <span className="text-[13.5px] font-bold tracking-[-0.3px] md:hidden xl:inline xl:text-lg xl:tracking-[-0.4px]">
            SafeRide <span className="text-brand">Priority</span>
          </span>
        </a>

        {/* from md: chapter names, centred */}
        <div className="hidden items-center justify-center md:flex" aria-label="Chapters">
          {LIVE_CHAPTERS.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                aria-current={on ? "true" : undefined}
                className={`relative whitespace-nowrap rounded-md px-1.5 py-1.5 text-[12px] font-bold transition-colors lg:px-2.5 lg:text-[12.5px] xl:px-3 xl:text-[13px] ${
                  on ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {c.short}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-1.5 -bottom-[3px] h-[2px] rounded-full bg-brand transition-opacity duration-200 lg:inset-x-2.5 xl:inset-x-3 ${
                    on ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* tablets only: one icon per chapter in the bar; phones get the bottom dock instead */}
        <div className="hidden items-center justify-end gap-0.5 sm:flex md:hidden">
          {LIVE_CHAPTERS.map((c) => {
            const on = active === c.id;
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                aria-label={c.label}
                aria-current={on ? "true" : undefined}
                className={`group relative flex h-[26px] w-[26px] items-center justify-center rounded-full border transition-colors active:bg-white/15 sm:h-[28px] sm:w-[28px] ${
                  on ? "border-brand text-brand" : "border-white/25 text-white"
                }`}
              >
                {CHAPTER_ICONS[c.id]}
                <span className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-white px-2 py-1 text-[10px] font-bold text-black opacity-0 shadow-[0_4px_12px_rgba(0,0,0,.3)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100">
                  {c.short}
                </span>
              </a>
            );
          })}
        </div>

        {/* the pill, always top right */}
        <a
          href="https://saferide-priority-app.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="col-start-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold text-black transition-all duration-200 hover:bg-brand hover:text-white hover:shadow-[0_6px_20px_rgba(37,99,235,.45)] md:px-4 md:text-[13px]"
        >
          <span className="md:hidden">Try the app</span>
          <span className="hidden md:inline">Try the pilot app</span>
        </a>
      </nav>
    </header>
  );
}

/* The phone dock: the eight chapters as a floating tab bar at the bottom,
   the active one opened into a pill with its name. Phones only. */
export function ChapterDock() {
  const [active] = useActiveChapter(CHAPTER_IDS);
  const current = active ?? LIVE_CHAPTERS[0].id;
  return (
    <nav
      aria-label="Chapters"
      className="fixed inset-x-3 bottom-3 z-[85] flex items-center justify-between gap-0.5 rounded-full border border-white/10 bg-black/90 px-2 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,.45)] backdrop-blur-md sm:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      {LIVE_CHAPTERS.map((c) => {
        const on = current === c.id;
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            aria-label={c.label}
            aria-current={on ? "true" : undefined}
            className={`flex min-w-0 items-center justify-center rounded-full transition-all duration-300 ${
              on ? "gap-1.5 bg-brand px-2.5 py-1.5 text-white" : "h-8 w-8 flex-none text-white/70 active:text-white"
            }`}
          >
            {CHAPTER_ICONS[c.id]}
            {on && <span className="truncate text-[10px] font-bold">{c.short}</span>}
          </a>
        );
      })}
    </nav>
  );
}
