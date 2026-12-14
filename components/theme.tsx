"use client";

import { useEffect, useSyncExternalStore } from "react";
import styles from "./StarryNight.module.css";

type Theme = "night" | "day";
const CHANGE = "themechange";

const read = (): Theme => (document.documentElement.dataset.theme === "day" ? "day" : "night");

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  return () => window.removeEventListener(CHANGE, onChange);
}

function toggle() {
  const next: Theme = read() === "day" ? "night" : "day";
  if (next === "day") document.documentElement.dataset.theme = "day";
  else delete document.documentElement.dataset.theme;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // storage blocked: the choice just isn't remembered
  }
  window.dispatchEvent(new Event(CHANGE));
}

function useTheme() {
  return useSyncExternalStore(subscribe, read, (): Theme => "night");
}

const label = (theme: Theme) => (theme === "day" ? "Switch to night mode" : "Switch to day mode");

/** The moon (or sun) in the hero. Click to change the time of day. It scrolls away with the hero. */
export function MoonToggle() {
  const theme = useTheme();
  return (
    <button type="button" onClick={toggle} aria-label={label(theme)} title={label(theme)} className={styles.moonContainer}>
      <span className={styles.moonOrbit}>
        <span className={styles.moon}>
          <span className={styles.moonCrater1} />
          <span className={styles.moonCrater2} />
          <span className={styles.moonCrater3} />
        </span>
        <span className={styles.moonHalo} />
      </span>
      <span className={styles.sunOrbit}>
        <span className={styles.sun} />
      </span>
    </button>
  );
}

/** Small button in the top menu, always in reach. */
export function ThemeToggle() {
  const theme = useTheme();

  // browser bar color on phones
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "day" ? "#b5daf8" : "#020510");
  }, [theme]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label(theme)}
      title={label(theme)}
      className="-my-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:text-accent"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* both drawn, CSS picks one, so the icon is right before React loads */}
        <path className="day:hidden" d="M12 4V2M12 22v-2M4 12H2M22 12h-2M6.3 6.3 4.9 4.900M19.100 19.100l-1.400-1.400M6.300 17.700l-1.400 1.400M19.100 4.900l-1.400 1.400M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
        <path className="hidden day:block" d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500Z" />
      </svg>
    </button>
  );
}
