"use client";

import { useEffect, useRef } from "react";
import styles from "./Journey.module.css";

const LIGHT_AT = 0.55; // how far down the screen the line is lit

/** Lights the line, stars and cards as they scroll past. Without JavaScript everything is simply lit. */
export default function JourneyScroll({ firstYear, children }: { firstYear: number; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const yearBox = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const sparks = [...el.querySelectorAll<HTMLElement>("[data-spark]")];
    const years = [...el.querySelectorAll<HTMLElement>("[data-year]")];
    let sparkTops: number[] = [];
    let yearTops: number[] = [];
    let frame = 0;

    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const lit = Math.max(0, Math.min(box.height, window.innerHeight * LIGHT_AT - box.top));
      el.style.setProperty("--lit", `${lit}px`);
      sparks.forEach((spark, i) => spark.toggleAttribute("data-on", sparkTops[i] <= lit));
      const year = years[yearTops.findLastIndex((top) => top <= lit)] ?? years[0];
      if (yearBox.current && year) yearBox.current.textContent = year.dataset.year ?? "";
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const measure = () => {
      const top = el.getBoundingClientRect().top;
      const offset = (item: HTMLElement) => item.getBoundingClientRect().top - top;
      sparkTops = sparks.map(offset);
      yearTops = years.map(offset);
      schedule();
    };

    measure();
    el.dataset.ready = "";
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div ref={root} className={styles.timeline}>
        <div className={styles.rail} aria-hidden="true" />
        <div className={styles.lit} aria-hidden="true" />
        {children}
        <div className={styles.head} aria-hidden="true" />
      </div>
      <div
        aria-hidden="true"
        className="fixed bottom-4 right-4 z-10 rounded-2xl border border-line/10 bg-card/90 px-4 py-2 xl:bottom-7 xl:left-7 xl:right-auto xl:px-5 xl:py-4"
      >
        <p ref={yearBox} className="font-serif text-xl leading-tight text-ink xl:text-3xl">
          {firstYear}
        </p>
        <div className="hidden xl:block">
          <Legend />
        </div>
      </div>
    </>
  );
}

export function Legend() {
  return (
    <div className="mt-2 text-xs leading-relaxed text-muted">
      <svg viewBox="0 0 60 20" className="mb-1 h-5 w-[60px] day:hidden" aria-hidden="true">
        <circle cx="4" cy="10" r="1.5" className="fill-star" />
        <circle cx="20" cy="10" r="3" className="fill-star" />
        <circle cx="44" cy="10" r="10" opacity="0.25" className="fill-accent" />
        <circle cx="44" cy="10" r="5.5" className="fill-accent" />
      </svg>
      <svg viewBox="0 0 60 20" className="mb-1 hidden h-5 w-[60px] day:block" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 9q2-2 4 1.500 2-3.500 4-1.500" className="stroke-star" />
        <path d="M16 8q3-3 6 2.500 3-5.500 6-2.500" className="stroke-star" />
        <path d="M34 7q5-5 10 4 5-9 10-4" strokeWidth="2.400" className="stroke-sunbird" />
      </svg>
      <span className="day:hidden">Bigger, brighter, busier sky</span>
      <span className="hidden day:inline">Bigger birds, busier flocks</span>
      <br />= more commits
    </div>
  );
}
