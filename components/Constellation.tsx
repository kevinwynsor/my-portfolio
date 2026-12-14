"use client";

import { useId, useState } from "react";
import type { Story } from "@/constants/resume";
import styles from "./Constellation.module.css";

type Shape = { stars: [x: number, y: number][]; lines: [from: number, to: number][]; bright: number };

// Made-up constellations, one per story, on a 200x140 grid. `bright` is the star drawn in gold.
const SHAPES = {
  // two people holding hands
  "The Duo": {
    stars: [[60, 20], [60, 45], [32, 68], [100, 66], [60, 86], [42, 126], [78, 126], [140, 20], [140, 45], [168, 68], [140, 86], [122, 126], [158, 126]],
    lines: [[0, 1], [1, 2], [1, 3], [1, 4], [4, 5], [4, 6], [7, 8], [8, 9], [8, 3], [8, 10], [10, 11], [10, 12]],
    bright: 3,
  },
  // taped parcel
  "The Stockroom": {
    stars: [[100, 12], [154, 37], [100, 62], [46, 37], [46, 98], [100, 128], [154, 98], [73, 24.5], [127, 49.5]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 0], [3, 4], [2, 5], [1, 6], [4, 5], [5, 6], [7, 8]],
    bright: 2,
  },
  // side view, headlight in gold
  "The Car": {
    stars: [[16, 102], [20, 76], [52, 70], [76, 40], [126, 40], [152, 70], [184, 80], [184, 102], [58, 86], [74, 104], [58, 122], [42, 104], [146, 86], [162, 104], [146, 122], [130, 104]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [2, 5], [0, 11], [9, 15], [13, 7], [8, 9], [9, 10], [10, 11], [11, 8], [12, 13], [13, 14], [14, 15], [15, 12]],
    bright: 6,
  },
  // triangle with an exclamation mark
  "The Warning": {
    stars: [[100, 12], [172, 128], [28, 128], [100, 50], [100, 86], [100, 108]],
    lines: [[0, 1], [1, 2], [2, 0], [3, 4]],
    bright: 5,
  },
  // feathers on top, cork in gold
  "The Shuttlecock": {
    stars: [[50, 24], [76, 14], [100, 22], [124, 14], [150, 24], [69, 62], [131, 62], [88, 102], [112, 102], [100, 128]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 7], [4, 6], [6, 8], [5, 6], [1, 7], [3, 8], [7, 8], [7, 9], [8, 9]],
    bright: 9,
  },
} satisfies Record<string, Shape>;

export type ConstellationName = keyof typeof SHAPES;

const BIRD_GAP = 13;

/** Day mode: one bird per star, plus more along the lines so the flock shows the shape without them. */
function flockOf({ stars, lines }: Shape) {
  const between = lines.flatMap(([a, b]) => {
    const [x1, y1] = stars[a];
    const [x2, y2] = stars[b];
    const steps = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / BIRD_GAP));
    return Array.from({ length: steps - 1 }, (_, i) => {
      const t = (i + 1) / steps;
      return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
    });
  });
  return [...stars, ...between]; // stars first, so `bright` still points at the right one
}

/** Faint constellation (a flock of birds by day) in the side space of a section. Wide screens only; hover, focus or click shows its story. */
export default function Constellation({
  story,
  side,
  range = "inset-y-0",
}: {
  story: Story;
  side: "left" | "right";
  /** Tailwind classes for the part of the section it stays in while scrolling */
  range?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const shape: Shape = SHAPES[story.constellation];
  const { stars, lines, bright } = shape;

  return (
    <aside
      aria-label={`Story: ${story.constellation}`}
      className={`pointer-events-none absolute ${range} hidden w-[200px] pt-14 xl:block ${
        side === "left" ? "right-full mr-8 2xl:mr-20" : "left-full ml-8 2xl:ml-20"
      }`}
    >
      <div
        className="pointer-events-auto sticky top-28"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onClick={() => setOpen(true)}
          className={`block w-full rounded-2xl text-center motion-safe:transition-opacity motion-safe:duration-500 ${
            open ? "opacity-100" : "opacity-60 day:opacity-100"
          }`}
        >
          <svg viewBox="0 0 200 140" className="w-full" aria-hidden="true">
            {lines.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={stars[a][0]}
                y1={stars[a][1]}
                x2={stars[b][0]}
                y2={stars[b][1]}
                strokeOpacity={open ? 0.8 : 0.45}
                className={`day:[stroke-dasharray:1.5_3.5] ${open ? "stroke-accent" : "stroke-trace day:opacity-0"} motion-safe:transition-all motion-safe:duration-500`}
              />
            ))}
            <g className="day:opacity-0 motion-safe:transition-opacity motion-safe:duration-700">
              {stars.map(([x, y], i) => (
                <g key={i} className={i === bright ? "fill-accent" : "fill-star"}>
                  <circle cx={x} cy={y} r={i === bright ? 8 : 5.5} opacity={open ? 0.3 : 0.12} />
                  <circle cx={x} cy={y} r={i === bright ? 3.2 : 2.1} />
                </g>
              ))}
            </g>
            <g
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-0 day:opacity-100 motion-safe:transition-opacity motion-safe:duration-700"
            >
              {flockOf(shape).map(([x, y], i) => (
                <g
                  key={i}
                  transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${i === bright ? 1.5 : 1})`}
                  className={i === bright ? "stroke-sunbird" : "stroke-star"}
                >
                  {/* negative delays keep the birds out of step */}
                  <g className={styles.bob} style={{ animationDelay: `${-((i * 1.7) % 8)}s` }}>
                    <path
                      d="M-4.600-1.200Q-2.300-3.600 0 .6 2.300-3.600 4.600-1.200"
                      strokeWidth="1.3"
                      className={styles.wings}
                      style={{ animationDelay: `${-((i * 0.37) % 1.8)}s` }}
                    />
                  </g>
                </g>
              ))}
            </g>
          </svg>
          <span className="mt-1 block text-xs tracking-[0.14em] text-body">
            {story.constellation}
          </span>
          <span className="block text-xs text-muted">{story.nickname}</span>
        </button>
        <p
          id={id}
          className={`mt-3 rounded-xl border border-line/10 bg-card/90 p-4 text-sm leading-relaxed text-body motion-safe:transition-all motion-safe:duration-300 ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          {story.text}
        </p>
      </div>
    </aside>
  );
}
