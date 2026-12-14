"use client";

import { useEffect, useRef, useState } from "react";

const arrow =
  "flex h-10 w-10 items-center justify-center rounded-full border border-[#3d4a99] bg-[#1a1f5e]/60 text-[#c8d4f0] transition-colors hover:border-[#6b7ee8] hover:text-[#e8eeff] aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:border-[#3d4a99] aria-disabled:hover:text-[#c8d4f0]";

/** Horizontal scroll-snap list. Children should be <li> elements. */
export default function Carousel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 2);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = list.current;
    el?.scrollBy({ left: direction * el.clientWidth });
  };

  return (
    <div>
      <div className="mb-4 mt-10 flex items-center justify-between gap-4">
        <h3 className="text-lg font-medium text-[#e8eeff]">{title}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous projects"
            aria-disabled={atStart}
            onClick={() => move(-1)}
            className={arrow}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next projects"
            aria-disabled={atEnd}
            onClick={() => move(1)}
            className={arrow}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <ul
        ref={list}
        tabIndex={0}
        aria-label={title}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto rounded-2xl [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
