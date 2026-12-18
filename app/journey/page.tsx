import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import JourneyScroll, { Legend } from "@/components/JourneyScroll";
import styles from "@/components/Journey.module.css";
import SiteHeader from "@/components/SiteHeader";
import StarCluster, { placeDay } from "@/components/StarCluster";
import StarryNight from "@/components/StarryNight";
import { milestones, profile } from "@/constants/resume";
import { getContributions } from "@/lib/contributions";

export const metadata: Metadata = {
  title: "Journey | Kevin Wynsor U. Kong",
  description: "A scroll through the years: career milestones and GitHub activity of Kevin Wynsor U. Kong.",
};

export const revalidate = 86400; // rebuilt at most once a day, for new commits

const QUIET_NOTE = {
  month: "2024-03",
  text: "Quiet sky here: most of my code in these years lived in employer repositories.",
};

const QUIET_MONTH = 22; // px
const skyHeight = (activeDays: number) =>
  activeDays ? Math.min(90 + activeDays * 10, 260) : QUIET_MONTH;

export default async function Journey() {
  const first = milestones[0].month;
  const firstYear = Number(first.slice(0, 4));
  const today = new Date().toISOString();
  const lastMonth = today.slice(0, 7);
  const lastYear = Number(today.slice(0, 4));
  const activeDays = Object.entries(await getContributions(firstYear, lastYear)).sort();

  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => {
    const year = firstYear + i;
    const months = Array.from({ length: 12 }, (_, m) => `${year}-${String(m + 1).padStart(2, "0")}`);
    return { year, months: months.filter((month) => month >= first && month <= lastMonth) };
  });

  return (
    <>
      <Analytics />
      <StarryNight stars={false} />
      <SiteHeader />

      <main className="overflow-x-clip">
        <div className="mx-auto flex min-h-[55svh] max-w-xl animate-fadeUp flex-col items-center justify-center px-4 py-16 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.18em] text-muted">My journey</p>
          <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Scroll through the years</h1>
          <p className="mt-5 leading-relaxed text-body">
            <span className="day:hidden">Each star cluster</span>
            <span className="hidden day:inline">Each flock</span> is a day I pushed code to GitHub. The
            cards are milestones from my resume.
          </p>
          <div className="mt-4 xl:hidden [&_svg]:mx-auto">
            <Legend />
          </div>
        </div>

        <JourneyScroll firstYear={firstYear}>
          {years.map(({ year, months }) => (
            <section key={year} data-year={year} aria-labelledby={`year-${year}`}>
              <h2 id={`year-${year}`} className={styles.year}>
                {year}
              </h2>
              {months.map((month) => {
                const index = milestones.findIndex((milestone) => milestone.month === month);
                const milestone = milestones[index];
                const cardSide = index % 2 ? "right" : "left";
                const days = activeDays
                  .filter(([date]) => date.startsWith(month))
                  .map(([date, count]) => ({ date, count, place: placeDay(date) }));
                // stars on the card's side go below it, the others can use the whole month
                const below = days.filter(({ place }) => place.side === cardSide);
                const beside = days.filter(({ place }) => place.side !== cardSide);
                const draw = ({ date, count, place }: (typeof days)[number]) => (
                  <StarCluster
                    key={date}
                    count={count}
                    place={place}
                    top={15 + ((Number(date.slice(8)) - 1) / 30) * 70}
                  />
                );

                return (
                  <div
                    key={month}
                    className={styles.month}
                    style={{ "--sky": `${skyHeight(days.length)}px` } as React.CSSProperties}
                  >
                    {milestone && (
                      <div className={styles.row} data-side={cardSide}>
                        <span data-spark className={styles.dot} aria-hidden="true" />
                        <article data-spark className={styles.card}>
                          <p className="text-xs tracking-wide text-accent">{milestone.date}</p>
                          <h3 className="my-1 font-medium text-ink">{milestone.title}</h3>
                          <p className="text-sm leading-relaxed text-body">{milestone.text}</p>
                        </article>
                      </div>
                    )}
                    {month === QUIET_NOTE.month && (
                      <div className={`${styles.row} ${styles.note}`}>
                        <p className="max-w-[370px] text-sm italic leading-relaxed text-muted">{QUIET_NOTE.text}</p>
                      </div>
                    )}
                    <div className={styles.sky} />
                    <div className={styles.strip} aria-hidden="true">
                      {below.map(draw)}
                    </div>
                    <div className={styles.open} aria-hidden="true">
                      {beside.map(draw)}
                    </div>
                  </div>
                );
              })}
            </section>
          ))}
        </JourneyScroll>

        {/* tall enough for the line to reach its end */}
        <footer className="mx-auto flex min-h-[50svh] max-w-xl flex-col items-center justify-center px-4 text-center text-sm leading-relaxed text-muted">
          <p>
            Activity from{" "}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              my GitHub profile
            </a>
            . Work in employer repositories isn&apos;t counted.
          </p>
        </footer>
      </main>
    </>
  );
}
