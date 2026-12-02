import { Reveal } from "./ui";
import { JugglingIllustration } from "./Sections";
import { Container, SectionHeader, Src } from "./case/primitives";
import { SECOND_JOB } from "@/content/case";

/* "The second job": the night itself, right after the hero and before the
   case map. The copy and the juggling illustration side by side, three
   sourced figures under them, then the problem hypothesis. */

const CARD_STYLE = [
  { cls: "bg-mist", textCls: "text-ink-soft", hintCls: "text-ink-faint", srcColor: undefined, dark: false },
  { cls: "bg-brand text-white", textCls: "text-[#D6E4FE]", hintCls: "text-[#D6E4FE]", srcColor: "text-[#D6E4FE]", dark: true },
  { cls: "bg-black text-white", textCls: "text-[#A6A6A6]", hintCls: "text-[#A6A6A6]", srcColor: undefined, dark: true },
];

export default function SecondJob() {
  const h = SECOND_JOB.hypothesis;
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-[50px]">
      <Container className="pt-14 sm:pt-20">
        <div className="grid items-center gap-8 sm:gap-12 [grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))]">
          <Reveal variant="left">
            <SectionHeader eyebrow={SECOND_JOB.eyebrow} glyph="clock" size="display" titleId="why-title" title={SECOND_JOB.title} />
            {SECOND_JOB.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="mb-3 text-base leading-[1.65] text-ink-soft [text-wrap:pretty] last:mb-0">
                {p}
              </p>
            ))}
          </Reveal>
          <div>
            <Reveal variant="right" className="rounded-3xl bg-mist p-[clamp(16px,3vw,34px)]">
              <JugglingIllustration />
            </Reveal>
            <div className="mt-2.5 text-xs text-[#A6A6A6]">{SECOND_JOB.caption}</div>
          </div>
        </div>

        {/* three sourced figures; on phones they deck up on scroll, like the other card rows */}
        <div className="mt-10 grid gap-3.5 sm:mt-14 [grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))]">
          {SECOND_JOB.stats.map((s, i) => {
            const st = CARD_STYLE[i];
            return (
              <div key={s.big} className="sticky sm:static" style={{ top: 64 + i * 8, zIndex: i + 1 }}>
                <div className="beam h-full">
                  <Reveal delay={i * 0.08} className={`flex h-full flex-col rounded-2xl p-6 ${st.cls}`}>
                    <p className="m-0">
                      <span className="block text-[clamp(34px,4vw,46px)] font-extrabold leading-[1.1] tracking-[-1.5px]">{s.big}</span>{" "}
                      <span className={`mt-1.5 block text-[13.5px] leading-[1.5] ${st.textCls}`}>{s.line}</span>
                    </p>
                    <div className="mt-auto pt-4">
                      <div className={`mb-1 text-[10.5px] font-bold tracking-[1.4px] ${st.hintCls}`}>SOURCE</div>
                      <Src k={s.src} dark={st.dark} colorClass={st.srcColor} />
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>

        {/* the paired line: backs "You've left the party first." */}
        <Reveal className="mt-6 max-w-[640px]">
          <p className="m-0 text-[13.5px] leading-[1.55] text-ink-soft">{SECOND_JOB.paired.text}</p>
          <div className="mt-1">
            <Src k={SECOND_JOB.paired.src} />
          </div>
        </Reveal>

        <Reveal className="mt-6 max-w-[900px]">
          <div className="rounded-r-xl border-l-4 border-brand bg-mist px-[18px] py-[15px] text-[14.5px] leading-[1.6]">
            <div className="mb-1 text-[10.5px] font-bold tracking-[1.4px] text-brand">{h.label}</div>
            {h.before}
            <strong>{h.strong}</strong>
            {h.after}
          </div>
          <p className="m-0 mt-3 text-[12px] leading-[1.5] text-[#A6A6A6]">{SECOND_JOB.note}</p>
        </Reveal>
      </Container>
    </section>
  );
}
