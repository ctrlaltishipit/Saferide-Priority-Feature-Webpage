"use client";

import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import { MARK, MARK_BLUE, MARK_VIEWBOX } from "./brandMark";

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
   the artwork for the ground it sits on: "dark" for dark grounds (white
   square, black shield), "light" for light grounds (black square, white
   shield). */
export function Logo({ size = 26, tone = "dark", className }: { size?: number; tone?: "dark" | "light"; className?: string }) {
  const m = MARK[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox={MARK_VIEWBOX}
      aria-hidden="true"
      className={className ? `flex-none ${className}` : "flex-none"}
    >
      <rect {...m.rect} />
      <path d={m.shield.d} fill="none" stroke={m.shield.stroke} strokeWidth={m.shield.strokeWidth} strokeLinejoin="round" />
      <circle {...m.dot} fill={MARK_BLUE} />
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
