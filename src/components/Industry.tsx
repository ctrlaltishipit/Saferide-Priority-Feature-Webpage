"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "./ui";
import { SourceLine, SourceSnippet, Src } from "./case/primitives";
import { SOURCE_LINES, WHY_RIDE_APP, sourceByUrl } from "@/content/case";
import { TiltCard } from "./case/Motion";
import { COVERAGE, PHASES, PORTABLE } from "@/content/case";

/* ─────────────────────────── Industry 101 ───────────────────────────
   Sourced market numbers for Indian ride-hailing, a TAM / SAM / SOM
   funnel, what each app ships for safety today, and where SafeRide Priority
   Priority fits as an add-on layer. India only, per the product rules. */

const MARKET: {
  big: string;
  text: string;
  cls: string;
  textCls: string;
  hintCls: string;
  pillCls: string;
  /** the publisher and date */
  sourceName: string;
  /** the source line shown under the figure */
  sourceNote: string;
  sourceUrl: string;
}[] = [
  {
    big: "46%",
    text: "of Indian working women named safety at work or on the way to and from work a top concern.",
    cls: "bg-mist",
    textCls: "text-ink-soft",
    hintCls: "text-ink-faint",
    pillCls: "bg-black text-white",
    sourceName: "Deloitte, 25 Apr 2024",
    sourceNote: SOURCE_LINES.deloitte.label,
    sourceUrl: SOURCE_LINES.deloitte.url,
  },
  {
    big: "75%",
    text: "of women who ride-hail to work say it is safer than their other options. 72% of men said the same.",
    cls: "bg-mist",
    textCls: "text-ink-soft",
    hintCls: "text-ink-faint",
    pillCls: "bg-black text-white",
    sourceName: "Oxford Economics, Dec 2023",
    sourceNote: SOURCE_LINES.oxford.label,
    sourceUrl: SOURCE_LINES.oxford.url,
  },
  {
    big: "2 in 100",
    text: "drivers on one major ride app in India are women, so a women-driver option can't cover 1 AM.",
    cls: "bg-mist",
    textCls: "text-ink-soft",
    hintCls: "text-ink-faint",
    pillCls: "bg-black text-white",
    sourceName: "Business Standard, 27 Nov 2024",
    sourceNote: SOURCE_LINES.bsDrivers.label,
    sourceUrl: SOURCE_LINES.bsDrivers.url,
  },
  {
    big: "Rs 17,500",
    text: "a year: what women students at Delhi University would pay for a safer route to college, 75% more than men.",
    cls: "bg-black text-white",
    textCls: "text-[#A6A6A6]",
    hintCls: "text-[#A6A6A6]",
    pillCls: "bg-white text-black",
    sourceName: "World Bank, July 2021",
    sourceNote: SOURCE_LINES.worldbank.label,
    sourceUrl: SOURCE_LINES.worldbank.url,
  },
];

/* One market number with its source line under it. Where a snippet image
   exists the screenshot card shows too; otherwise the line alone. */
function StatCard({ s, delay }: { s: (typeof MARKET)[number]; delay: number }) {
  const dark = s.cls.includes("text-white");
  return (
    <Reveal delay={delay} className="h-full">
      <div className={`flex h-full flex-col rounded-2xl p-6 ${s.cls}`}>
        <p className="m-0">
          <span className="block whitespace-nowrap text-[clamp(30px,3.4vw,40px)] font-extrabold tracking-[-1.5px]">{s.big}</span>{" "}
          <span className={`mt-1.5 block text-[13.5px] leading-[1.5] ${s.textCls}`}>{s.text}</span>
        </p>
        <div className="mt-auto pt-4">
          <div className={`mb-1 text-[10.5px] font-bold tracking-[1.4px] ${s.hintCls}`}>SOURCE</div>
          {sourceByUrl(s.sourceUrl) && <SourceSnippet url={s.sourceUrl} compact dark={dark} className="mb-2" />}
          <SourceLine label={s.sourceNote} url={s.sourceUrl} dark={dark} />
        </div>
      </div>
    </Reveal>
  );
}

/* TAM / SAM / SOM as three rings. Hover or tap a ring, or its card below,
   and it grows with its number, its tag and its source beside it. The rings
   pop in the first time they scroll into view. */
const RINGS: { tag: string; title: string; big: string; sub: string; text: string; kind: "SOURCED" | "ASSUMPTION"; srcUrl?: string; note?: string }[] = [
  {
    tag: "TAM",
    title: "India's app cab trips",
    big: "1.6M a day",
    sub: "my working input, not a sourced figure",
    text: "The whole market. No source at my bar publishes daily app cab trips for India, so this is the input the money model uses, labelled as an estimate.",
    kind: "ASSUMPTION",
  },
  {
    tag: "SAM",
    title: "Late nights in the big metros",
    big: "~2 lakh",
    sub: "rides a night, 8 PM to 5 AM",
    text: "My estimate: 10 to 15% of daily cab trips run at night. No platform publishes the night share, so this number is an assumption and says so.",
    kind: "ASSUMPTION",
    note: "No public source publishes the night share. Stage 1 of the pilot replaces this assumption with Uber's own number.",
  },
  {
    tag: "SOM",
    title: "Hyderabad after dark",
    big: "13,000 to 19,000",
    sub: "night trips a night, my estimate",
    text: "The first bite: 1.6M × 10 to 15% × 8%, the same math as the money model. Hyderabad's police already run a ride watch, T-Safe.",
    kind: "ASSUMPTION",
  },
];

const RING_R = [200, 140, 80];
const RING_FILL = ["#E3EDFE", "#BED4FB", "#2563EB"];
const RING_STROKE = ["#A9C7FA", "#7FA6F5", "#1E6091"];

function MarketRings() {
  const [active, setActive] = useState(2);
  const [shown, setShown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mx-auto max-w-[880px] rounded-3xl border border-line bg-white p-4 sm:p-6">
      <div className="grid items-center gap-5 sm:grid-cols-[240px_1fr] sm:gap-8">
        {/* the rings, small and quiet */}
        <div className="mx-auto w-full max-w-[210px] sm:max-w-none">
          <svg viewBox="0 0 440 440" className="block h-auto w-full" role="group" aria-label="Three rings: the whole market, the late-night slice, the Hyderabad pilot">
            <style>{`@keyframes ringIn { from { transform: scale(.55); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
            {RINGS.map((ring, i) => {
              const on = active === i;
              return (
                <g
                  key={ring.tag}
                  role="button"
                  tabIndex={0}
                  aria-label={`${ring.tag}: ${ring.title}, ${ring.big}`}
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  style={{
                    transformOrigin: "220px 220px",
                    transformBox: "view-box",
                    transform: on ? "scale(1.05)" : "scale(1)",
                    transition: "transform .35s cubic-bezier(.16,1,.3,1)",
                    animation: shown ? `ringIn .7s ${i * 0.12}s cubic-bezier(.16,1,.3,1) both` : "none",
                    opacity: shown ? undefined : 0,
                    cursor: "pointer",
                    outline: "none",
                  }}
                >
                  <circle cx="220" cy="220" r={RING_R[i]} fill={RING_FILL[i]} stroke={on ? "#0D1827" : RING_STROKE[i]} strokeWidth={on ? 3 : 1.5} />
                  {i < 2 && (
                    <text x="220" y={220 - RING_R[i] + 34} textAnchor="middle" fontSize="14" fontWeight="800" letterSpacing="1.5" fill={i === 0 ? "#1E6091" : "#1D2A44"} fontFamily="Helvetica,Arial">
                      {ring.tag}
                    </text>
                  )}
                </g>
              );
            })}
            <text x="220" y="227" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="1.5" fill="#fff" fontFamily="Helvetica,Arial" pointerEvents="none">
              SOM
            </text>
          </svg>
        </div>

        {/* the switch and the detail; every state renders in the same cell, so nothing moves */}
        <div className="min-w-0">
          <div className="flex rounded-full border border-line bg-mist p-1" role="tablist" aria-label="Market layers">
            {RINGS.map((ring, i) => (
              <button
                key={ring.tag}
                type="button"
                role="tab"
                aria-selected={active === i}
                onClick={() => setActive(i)}
                className={`flex-1 rounded-full px-2 py-1.5 text-[12px] font-bold transition-colors ${
                  active === i ? "bg-black text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {ring.tag}
              </button>
            ))}
          </div>
          <div className="mt-4 grid" aria-live="polite">
            {RINGS.map((ring, i) => {
              const src = ring.srcUrl ? sourceByUrl(ring.srcUrl) : null;
              return (
                <div key={ring.tag} aria-hidden={active !== i} className={`min-w-0 [grid-area:1/1] ${active === i ? "" : "invisible"}`}>
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="text-[26px] font-extrabold tracking-[-1px]">{ring.big}</span>
                    <span className="text-[12.5px] font-semibold text-ink-faint">{ring.sub}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span className="text-[14.5px] font-extrabold tracking-[-0.2px]">{ring.title}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-[1px] ${ring.kind === "SOURCED" ? "bg-[#E3EDFE] text-brand" : "bg-[#FFF1D6] text-[#8A5A00]"}`}>{ring.kind}</span>
                  </div>
                  <p className="m-0 mt-1.5 text-[13px] leading-[1.55] text-ink-soft">{ring.text}</p>
                  {ring.srcUrl && src ? (
                    <div className="mt-3">
                      <a
                        href={ring.srcUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-mist p-1.5 pr-3 transition-colors hover:border-brand"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={src.img} alt="" className="h-10 w-16 flex-none rounded-lg border border-line object-cover object-top" />
                        <span className="min-w-0 flex-1 truncate text-[12px] font-bold">{src.name}</span>
                        <span className="flex-none text-[13px] font-bold text-brand">→</span>
                      </a>
                    </div>
                  ) : ring.note ? (
                    <p className="m-0 mt-3 rounded-xl border border-dashed border-[#E2C79A] bg-[#FFF7EC] px-3 py-2 text-[12px] leading-[1.5] text-[#7A4B00]">
                      {ring.note}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* What each player ships for safety today. */
const PLAYERS: {
  name: string;
  note: string;
  srcUrl: string;
  items: { t: string; when: string }[];
}[] = [
  {
    name: "Uber India",
    note: "The baseline this case is measured against. The deepest in-ride toolkit of the three.",
    srcUrl: "https://www.uber.com/en-IN/newsroom/uber-introduces-new-features-to-elevate-safety",
    items: [
      { t: "Trip PIN before boarding", when: "at pickup" },
      { t: "Share My Trip with up to 5 contacts", when: "during the ride" },
      { t: "RideCheck flags odd stops and detours", when: "during the ride" },
      { t: "In-app audio recording", when: "during the ride" },
      { t: "SOS and a 24x7 safety line", when: "during the ride" },
      { t: "Women Rider Preference, for women drivers", when: "driver side" },
    ],
  },
  {
    name: "Ola",
    note: "AI watch plus police tie-ups.",
    srcUrl:
      "https://www.olacabs.com/media/in/press/ola-to-roll-out-guardian-feature-in-more-markets-across-india-and-australia-bolsters-platform-safety",
    items: [
      { t: "Start Code before the trip begins", when: "at pickup" },
      { t: "Guardian AI watches route and stops", when: "during the ride" },
      { t: "Emergency button wired to police", when: "during the ride" },
      { t: "Ride pooling switched off 11 PM to 6 AM", when: "booking rule" },
    ],
  },
  {
    name: "Rapido",
    note: "India's volume leader, lighter on safety depth.",
    srcUrl: "https://www.sightsinplus.com/news/industry-news/rapido-launches-women-only-pink-bikes-creating-25000-jobs",
    items: [
      { t: "SOS and emergency contacts", when: "during the ride" },
      { t: "Live tracking and location share", when: "during the ride" },
      { t: "Bike Pink, women captains for women riders", when: "Chennai and Karnataka" },
    ],
  },
  {
    name: "Hyderabad city layer",
    note: "The police already run a night watch.",
    srcUrl: "https://telanganatoday.com/explainer-what-is-t-safe-and-how-to-use-it",
    items: [
      { t: "T-Safe, dial 100 ride monitoring with auto check-ins", when: "during the ride" },
      { t: "331 SHE Teams across Telangana", when: "on the street" },
      { t: "SHE Shuttle in the IT corridor", when: "last mile" },
    ],
  },
];

function PlayerCard({ p, delay }: { p: (typeof PLAYERS)[number]; delay: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <TiltCard className="h-full">
      <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
        <div className="text-[16px] font-extrabold tracking-[-0.3px]">{p.name}</div>
        <div className="mt-0.5 text-[12.5px] text-ink-faint">{p.note}</div>
        <ul className="m-0 mt-4 flex list-none flex-col gap-2.5 p-0">
          {p.items.map((it) => (
            <li key={it.t} className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
              <span className="min-w-[150px] flex-1 text-[13px] leading-[1.45] text-ink-soft">{it.t}</span>
              <span className="mt-0.5 shrink-0 rounded-full bg-mist px-2 py-0.5 text-[10px] font-bold tracking-[0.4px] text-ink-faint">
                {it.when}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-4">
          <SourceSnippet url={p.srcUrl} compact />
        </div>
      </div>
      </TiltCard>
    </Reveal>
  );
}

/* The aha: where each app's safety work starts today, and where SafeRide Priority
   starts. The empty first column is the whole case in one picture. */
const DOT = { 0: "bg-[#E2E2E2]", 1: "bg-caution", 2: "bg-safe" } as const;
function CoverageStrip() {
  return (
    <Reveal className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
      <style>{`@keyframes ahaPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(37,99,235,.45); } 50% { box-shadow: 0 0 0 10px rgba(37,99,235,0); } }`}</style>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 pt-5">
        <div className="text-[11px] font-bold tracking-[1.8px] text-ink-faint">WHEN THE SAFETY WORK STARTS</div>
        <div className="text-[12px] text-ink-faint">green: full · amber: partial · grey: nothing yet</div>
      </div>
      <div className="px-5 pb-5 pt-3">
        {/* header row: phases. On phones the phase names sit above each dot column as short labels */}
        <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] items-end gap-2 pb-2">
          <div />
          {PHASES.map((ph) => (
            <div key={ph.key} className={`rounded-lg px-1 py-1 text-center text-[10px] font-bold leading-tight tracking-[0.4px] sm:text-[11px] ${ph.key === "before" ? "bg-[rgba(37,99,235,.08)] text-brand" : "text-ink-faint"}`}>
              {ph.label.toUpperCase()}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-1.5">
          {COVERAGE.map((row) => (
            <div key={row.app} className={`grid grid-cols-[1.4fr_repeat(4,1fr)] items-center gap-2 rounded-xl px-2 py-2 ${row.ours ? "bg-black text-white" : "bg-mist"}`}>
              <div className="min-w-0">
                <div className="truncate text-[13px] font-extrabold tracking-[-0.2px]">{row.app}</div>
                <div className={`hidden text-[11px] leading-[1.35] sm:block ${row.ours ? "text-[#C9C9C9]" : "text-ink-faint"}`}>{row.note}</div>
              </div>
              {PHASES.map((ph) => {
                const c = row.cover[ph.key];
                return (
                  <div key={ph.key} className="flex justify-center">
                    <span
                      className={`h-3.5 w-3.5 rounded-full ${DOT[c]} ${row.ours && ph.key === "before" ? "ring-2 ring-brand" : ""}`}
                      style={row.ours && c === 2 ? { animation: "ahaPulse 2.2s ease-out infinite" } : undefined}
                      aria-label={`${row.app}: ${ph.label}: ${["nothing yet", "partial", "full"][c]}`}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <p className="m-0 mt-4 max-w-[760px] text-[13.5px] leading-[1.6] text-ink-soft">
          <span className="font-extrabold text-ink">{PORTABLE.title}</span> {PORTABLE.text}
        </p>
      </div>
    </Reveal>
  );
}

/* The white space, with the structural reason it persists. The timing
   argument (fines, T-Safe, the US-only driver preference) lives in the
   Why now block of chapter 1. */
const FIT: string[] = [
  "Almost every tool above starts working after the car does. The minutes before booking stay empty, and that is exactly where the SafeRide Priority feature lives.",
  "The gap is structural: each app added safety tools one switch at a time, and no team owns the moment before the booking. Sequencing those switches into one flow is a product job.",
  "Hyderabad police built T-Safe and want cab apps to plug into it. The tracking link and circle SMS are shaped to be that bridge.",
  "Nothing here is Uber-only. The same toggle, brief, committed pickup and circle can sit inside Ola, Rapido, inDrive or Mana Yatri. Uber goes first because its toolkit reads out fastest.",
];

export default function Industry() {
  return (
    <div id="industry" className="mt-10 sm:mt-16">
      <div className="mb-2.5 text-xs font-bold tracking-[1.6px] text-ink-faint">INDUSTRY 101</div>
      <h2 className="m-0 mb-3 max-w-[760px] text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.08] tracking-[-1.1px]">
        The market I am
        <br />
        building into.
      </h2>
      <p className="mb-8 max-w-[640px] text-base leading-[1.65] text-ink-soft [text-wrap:pretty]">
        Ride-hailing in India is huge, growing fast, and fought over by three big apps. Here is
        the market in numbers, the slice I am aiming at, and what every player already ships
        for safety. Every number carries its source on the card, and the market sizes are my own estimates.
      </p>

      {/* why a ride app would add it */}
      <Reveal className="mb-8 max-w-[900px]">
        <div className="rounded-2xl border-l-4 border-brand bg-mist p-6">
          <div className="mb-1.5 text-[10.5px] font-bold tracking-[1.4px] text-brand">{WHY_RIDE_APP.label}</div>
          <p className="m-0 text-[15px] leading-[1.65] text-ink">{WHY_RIDE_APP.body}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5">
            <Src k="ncw" />
            <Src k="etHc" label={WHY_RIDE_APP.etHcLabel} />
            <Src k="tsafe" />
          </div>
        </div>
      </Reveal>

      {/* Market snapshot */}
      <div className="grid gap-3.5 [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))]">
        {MARKET.map((s, i) => (
          <div key={s.big} className="sticky sm:static" style={{ top: 64 + i * 8, zIndex: i + 1 }}>
            <div className="beam h-full">
              <StatCard s={s} delay={i * 0.08} />
            </div>
          </div>
        ))}
      </div>
      <p className="m-0 mt-3 text-[12px] leading-[1.5] text-[#A6A6A6]">
        No source I trust yet sizes India&apos;s late-night ride market, so the rings below are my own estimates and say so.
      </p>

      {/* TAM / SAM / SOM */}
      <div className="mt-8 sm:mt-12">
        <Reveal className="mx-auto max-w-[720px] text-center">
          <h3 className="m-0 text-[clamp(22px,2.6vw,32px)] font-extrabold leading-[1.12] tracking-[-0.8px]">
            The slice I am aiming at.
          </h3>
          <p className="mt-3 text-[15px] leading-[1.65] text-ink-soft [text-wrap:pretty]">
            The outer ring is the whole market. The middle is late nights in the big metros, where the fear lives. The
            centre is the first bite: Hyderabad, 8 PM to 5 AM. Tap a ring or a tab.
          </p>
        </Reveal>
        <div className="mt-8">
          <MarketRings />
        </div>
      </div>

      {/* Competitor safety features */}
      <div className="mt-8 sm:mt-12">
        <h3 className="m-0 mb-2 text-[clamp(22px,2.6vw,32px)] font-extrabold leading-[1.12] tracking-[-0.8px]">
          What each app ships for safety today.
        </h3>
        <p className="mb-6 max-w-[640px] text-[14.5px] leading-[1.6] text-ink-soft">
          Read the small tags. Nearly everything switches on during the ride. That is the
          pattern SafeRide Priority is built to complete.
        </p>
        <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,265px),1fr))]">
          {PLAYERS.map((p, i) => (
            <div key={p.name} className="sticky sm:static" style={{ top: 64 + i * 8, zIndex: i + 1 }}>
              <PlayerCard p={p} delay={i * 0.06} />
            </div>
          ))}
        </div>
      </div>

      <CoverageStrip />

      {/* Where SafeRide Priority fits */}
      <Reveal className="mt-6">
        <div className="beam">
          <div className="rounded-2xl bg-black p-7 text-white sm:p-9">
            <div className="text-[11px] font-bold tracking-[1.8px] text-[#8f8f8f]">
              THE SAFERIDE PRIORITY FEATURE, ACROSS RIDING APPS
            </div>
            <div className="mt-2 text-[clamp(20px,2.4vw,28px)] font-extrabold leading-[1.15] tracking-[-0.6px]">
              An add-on layer any riding app could adopt.
            </div>
            {/* two rails, read top to bottom: 1 over 2 on the left, 3 over 4 on the right */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-10">
              {[FIT.slice(0, 2), FIT.slice(2, 4)].map((col, ci) => (
                <ol key={ci} className="m-0 flex list-none flex-col gap-6 p-0">
                  {col.map((f, i) => {
                    const n = ci * 2 + i + 1;
                    const last = i === col.length - 1;
                    return (
                      <li key={n} className="relative flex gap-4">
                        {!last && <span className="absolute bottom-[-18px] left-[15px] top-9 border-l-2 border-dashed border-white/20" aria-hidden="true" />}
                        <span className="relative z-[1] mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand text-[13px] font-extrabold text-white shadow-[0_0_0_5px_rgba(37,99,235,.16)]">
                          {n}
                        </span>
                        <p className="m-0 text-[13.5px] leading-[1.6] text-[#C9C9C9]">{f}</p>
                      </li>
                    );
                  })}
                </ol>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
