"use client";

import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { MARK_DASHES, MARK_ISLAND, MARK_LEFT, MARK_RATIO, MARK_RIGHT, MARK_TONES, MARK_VIEWBOX } from "./brandMark";

/* Scroll-reveal wrapper: adds .in when the element enters the viewport. */
export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  style,
  as: Tag = "div",
}: {
  children: ReactNode;
  variant?: "up" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "section" | "figure";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const variantClass =
    variant === "left"
      ? "reveal reveal-left"
      : variant === "right"
        ? "reveal reveal-right"
        : variant === "scale"
          ? "reveal reveal-scale"
          : "reveal";

  return (
    <Tag
      ref={ref as never}
      className={`${variantClass} ${className}`}
      style={{ ...style, ["--reveal-delay" as string]: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}

/* SafeRide Priority logomark. `size` is the rendered height; `tone` picks
   the artwork for the ground it sits on ("dark" for dark grounds). */
export function Logo({ size = 26, tone = "dark", className }: { size?: number; tone?: "dark" | "light"; className?: string }) {
  const c = MARK_TONES[tone];
  return (
    <svg
      width={Math.round(size * MARK_RATIO * 100) / 100}
      height={size}
      viewBox={MARK_VIEWBOX}
      aria-hidden="true"
      className={className ? `flex-none ${className}` : "flex-none"}
    >
      <path d={MARK_LEFT} fill={c.left} />
      <path d={MARK_RIGHT} fill={c.right} />
      <path d={MARK_ISLAND} fill={c.right} />
      <path d={MARK_DASHES} fill={c.dash} />
    </svg>
  );
}

/* Small event bus so the flow cards / rail / tour can drive the prototype. */
export const JUMP_EVENT = "saferide:jump";

export interface JumpDetail {
  n: number;
  auto: boolean;
}

export function jumpToStep(step: number, auto = false) {
  window.dispatchEvent(
    new CustomEvent<JumpDetail>(JUMP_EVENT, { detail: { n: step, auto } })
  );
  if (!auto) {
    document.getElementById("prototype")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
