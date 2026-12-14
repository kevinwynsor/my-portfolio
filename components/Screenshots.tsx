"use client";

import Image from "next/image";
import { useState } from "react";
import type { Screenshot } from "@/constants/resume";

/** One large screenshot with the others as thumbnails. Clicking a thumbnail swaps it with the large one. */
export default function Screenshots({ project, shots }: { project: string; shots: Screenshot[] }) {
  // indexes into `shots`; the first one is shown large
  const [order, setOrder] = useState(() => shots.map((_, i) => i));
  const current = shots[order[0]];

  const swap = (slot: number) =>
    setOrder((old) => {
      const next = [...old];
      [next[0], next[slot]] = [next[slot], next[0]];
      return next;
    });

  return (
    <figure className="mb-5">
      <Image
        src={current.src}
        alt={`${project}: ${current.alt}`}
        width={1600}
        height={1000}
        sizes="(min-width: 768px) 686px, 90vw"
        className="h-auto w-full rounded-lg border border-white/10"
      />
      <figcaption aria-live="polite" className="mt-2 text-xs text-[#a9b8d8]">
        {current.label} · Sample data
      </figcaption>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {order.slice(1).map((index, i) => (
          <button
            key={i}
            type="button"
            onClick={() => swap(i + 1)}
            aria-label={`Show ${project} screenshot: ${shots[index].label}`}
            className="overflow-hidden rounded-lg border border-white/10 opacity-75 transition hover:border-[#6b7ee8] hover:opacity-100 focus-visible:opacity-100"
          >
            <Image
              src={shots[index].src}
              alt=""
              width={1600}
              height={1000}
              sizes="(min-width: 768px) 337px, 45vw"
              className="h-auto w-full"
            />
          </button>
        ))}
      </div>
    </figure>
  );
}
