"use client";

import { useId, useState } from "react";
import type { Story } from "@/constants/resume";

type Shape = { stars: [x: number, y: number][]; lines: [from: number, to: number][]; bright: number };

// Simplified shapes on a 200x140 grid. `bright` is the star drawn in gold.
const SHAPES = {
  "Ursa Minor": {
    stars: [[20, 25], [55, 38], [88, 55], [118, 68], [165, 62], [172, 95], [128, 100]],
    lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
    bright: 0,
  },
  Libra: {
    stars: [[52, 70], [100, 20], [150, 60], [42, 120], [162, 112]],
    lines: [[0, 1], [1, 2], [0, 2], [0, 3], [2, 4]],
    bright: 1,
  },
  Gemini: {
    stars: [[65, 15], [112, 22], [55, 50], [116, 60], [42, 86], [110, 95], [22, 122], [60, 124], [94, 130], [142, 124]],
    lines: [[0, 2], [2, 4], [4, 6], [4, 7], [1, 3], [3, 5], [5, 8], [5, 9], [2, 3]],
    bright: 1,
  },
  Scorpius: {
    stars: [[34, 16], [26, 42], [34, 68], [68, 52], [84, 76], [94, 102], [116, 122], [148, 122], [168, 100], [156, 80]],
    lines: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]],
    bright: 3,
  },
  Cygnus: {
    stars: [[42, 18], [78, 50], [116, 82], [164, 122], [122, 22], [54, 88], [28, 116]],
    lines: [[0, 1], [1, 2], [2, 3], [4, 1], [1, 5], [5, 6]],
    bright: 0,
  },
} satisfies Record<string, Shape>;

export type ConstellationName = keyof typeof SHAPES;

/** Faint constellation in the side space of a section. Wide screens only; hover, focus or click shows its story. */
export default function Constellation({ story, side }: { story: Story; side: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const { stars, lines, bright }: Shape = SHAPES[story.constellation];

  return (
    <aside
      aria-label={`Story: ${story.constellation}`}
      className={`pointer-events-none absolute inset-y-0 hidden w-[200px] pt-14 xl:block ${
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
            open ? "opacity-100" : "opacity-60"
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
                stroke={open ? "#F4D58D" : "#8fa3e0"}
                strokeOpacity={open ? 0.8 : 0.45}
                className="motion-safe:transition-all motion-safe:duration-500"
              />
            ))}
            {stars.map(([x, y], i) => (
              <g key={i} fill={i === bright ? "#F4D58D" : "#ffffff"}>
                <circle cx={x} cy={y} r={i === bright ? 8 : 5.5} opacity={open ? 0.3 : 0.12} />
                <circle cx={x} cy={y} r={i === bright ? 3.2 : 2.1} />
              </g>
            ))}
          </svg>
          <span className="mt-1 block text-xs tracking-[0.14em] text-[#c8d4f0]">
            {story.constellation}
          </span>
          <span className="block text-xs text-[#a9b8d8]">{story.nickname}</span>
        </button>
        <p
          id={id}
          className={`mt-3 rounded-xl border border-white/10 bg-[#0b1628]/90 p-4 text-sm leading-relaxed text-[#c8d4f0] motion-safe:transition-all motion-safe:duration-300 ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
        >
          {story.text}
        </p>
      </div>
    </aside>
  );
}
