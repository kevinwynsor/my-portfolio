import { seededRandom } from "@/lib/random";
import styles from "./Journey.module.css";

const FULL_SIZE = 20; // commits in a day that give the biggest star
const GOLD = 8;
const FLARE = 10;
const SHOOTING = 15;

const n = (value: number) => Number(value.toFixed(1));
const circle = (x: number, y: number, r: number) =>
  `M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0`;
const bird = (x: number, y: number, s: number) =>
  `M${n(x - 4.6 * s)} ${n(y - 1.2 * s)}q${n(2.3 * s)} ${n(-2.4 * s)} ${n(4.6 * s)} ${n(1.8 * s)}q${n(2.3 * s)} ${n(-4.2 * s)} ${n(4.6 * s)} ${n(-1.8 * s)}`;

/** The same date always lands in the same spot, so the daily refresh never reshuffles the sky. */
export function placeDay(date: string) {
  const random = seededRandom(Number(date.replaceAll("-", "")) * 7);
  random(); // the first value barely differs between neighboring dates
  random();
  return { side: random() < 0.5 ? "left" : "right", near: random() ** 0.8, across: random(), random } as const;
}

/** One day of commits: a star cluster at night, a small flock by day. */
export default function StarCluster({
  count,
  top,
  place: { side, near, across, random },
}: {
  count: number;
  /** percent from the top of the month's sky */
  top: number;
  place: ReturnType<typeof placeDay>;
}) {
  const weight = Math.min(count, FULL_SIZE) / FULL_SIZE;
  const size = 1.5 + weight * 4.5;
  const gold = count >= GOLD;
  const around = Array.from({ length: Math.min(count, 30) - 1 }, () => {
    const angle = random() * Math.PI * 2;
    const distance = 10 + random() * (18 + weight * 45);
    return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance * 0.7, r: 0.6 + random() };
  });

  return (
    <span
      data-spark
      data-side={side}
      className={styles.cluster}
      style={{ top: `${n(top)}%`, "--near": near.toFixed(3), "--across": across.toFixed(3) } as React.CSSProperties}
    >
      <svg width="2" height="2" viewBox="-1 -1 2 2" overflow="visible" className="block">
        <g className="day:hidden">
          <path d={around.map(({ x, y, r }) => circle(x, y, r)).join("")} className="fill-star" opacity="0.75" />
          <g className={gold ? "fill-accent" : "fill-star"}>
            <g
              className={styles.twinkle}
              style={{ animationDuration: `${n(1.5 + random() * 3)}s`, animationDelay: `${n(-random() * 3)}s` }}
            >
              <circle r={n(size * 4)} opacity="0.08" className={gold ? undefined : "fill-glow"} />
              <circle r={n(size * 2.2)} opacity="0.22" className={gold ? undefined : "fill-glow"} />
              <circle r={n(size)} />
              {count >= FLARE && (
                <path
                  d={`M${n(-20 - weight * 28)} 0L0-.9 ${n(20 + weight * 28)} 0 0 .9ZM0 ${n(-20 - weight * 28)}L.9 0 0 ${n(20 + weight * 28)}-.9 0Z`}
                  opacity="0.8"
                />
              )}
            </g>
          </g>
        </g>
        <g className="hidden day:block" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d={around.slice(0, 14).map(({ x, y, r }) => bird(x, y, 0.5 + r * 0.3)).join("")}
            className="stroke-star"
            strokeWidth="1.1"
          />
          <path
            d={bird(0, 0, 1.1 + weight * 1.6)}
            className={gold ? "stroke-sunbird" : "stroke-star"}
            strokeWidth={n(1.4 + weight)}
          />
        </g>
      </svg>
      {count >= SHOOTING && <span className={styles.shooting} />}
    </span>
  );
}
