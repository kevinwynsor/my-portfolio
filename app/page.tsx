import { Analytics } from "@vercel/analytics/next";
import Carousel from "@/components/Carousel";
import Constellation from "@/components/Constellation";
import Screenshots from "@/components/Screenshots";
import StarryNight from "@/components/StarryNight";
import { MoonToggle, ThemeToggle } from "@/components/theme";
import {
  profile,
  projects,
  stories,
  type Story,
} from "@/constants/resume";

const nav = ["About", "Projects", "Contact"];

const card = "rounded-2xl border border-line/10 bg-card/80 p-6 backdrop-blur-sm";

const featuredProjects = projects.filter((project) => project.url);
const otherProjects = projects.filter((project) => !project.url);

function Section({
  title,
  id = title.toLowerCase(),
  story,
  side = "left",
  children,
}: {
  title: string;
  id?: string;
  story?: Story;
  side?: "left" | "right";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-20 py-14">
      <h2 className="mb-8 font-serif text-3xl text-ink">{title}</h2>
      {children}
      {story && <Constellation story={story} side={side} />}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-tagline bg-tag/60 px-3 py-1 text-xs text-body">
      {children}
    </li>
  );
}

export default function Portfolio() {
  return (
    <>
      <Analytics />
      <StarryNight />

      <header className="sticky top-0 z-20 border-b border-line/5 bg-page/70 backdrop-blur-sm">
        <nav
          aria-label="Sections"
          className="mx-auto flex max-w-3xl items-center gap-x-5 overflow-x-auto px-4 py-4 text-sm text-muted sm:justify-end"
        >
          {nav.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="whitespace-nowrap transition-colors hover:text-accent"
            >
              {item}
            </a>
          ))}
          <ThemeToggle />
        </nav>
      </header>

      <div className="relative flex min-h-[calc(100svh-53px)] items-center px-4">
        <MoonToggle />
        <div className="relative mx-auto w-full max-w-3xl animate-fadeUp">
          <p className="mb-4 text-xs uppercase tracking-[0.18em] text-muted">
            {profile.role}
          </p>
          <h1 className="font-serif text-5xl leading-tight text-ink sm:text-7xl">
            {profile.name}
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl border border-tagline bg-tag px-7 py-3 text-sm tracking-widest text-body transition-all duration-300 hover:-translate-y-px hover:border-glow hover:bg-taghover hover:text-ink hover:shadow-[0_4px_24px_rgba(80,100,220,0.25)]"
            >
              View projects
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl border border-line/15 px-7 py-3 text-sm tracking-widest text-body transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 pb-10 xl:pb-20">
        <Section title="About" story={stories.about}>
          <p className={`${card} leading-relaxed text-body`}>{profile.summary}</p>
        </Section>

        <Section title="Projects" story={stories.projects} side="right">
          <div className="space-y-5">
            {featuredProjects.map((project) => (
              <article key={project.name} className={card}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium text-ink">{project.name}</h3>
                  <p className="text-sm text-muted">{project.period}</p>
                </div>
                <p className="mb-4 mt-4 text-sm leading-relaxed text-body">
                  {project.description}
                </p>
                {project.screenshots && (
                  <Screenshots project={project.name} shots={project.screenshots} />
                )}
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </ul>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit site: ${project.name} (opens in new tab)`}
                  className="mt-5 inline-block text-sm text-accent underline-offset-4 hover:underline"
                >
                  Visit site
                </a>
              </article>
            ))}
          </div>
          <Carousel title="Other projects">
            {otherProjects.map((project) => (
              <li
                key={project.name}
                className={`${card} flex w-[85%] shrink-0 snap-start flex-col sm:w-[calc(50%-10px)]`}
              >
                <h4 className="font-medium text-ink">{project.name}</h4>
                <p className="mt-1 text-xs text-muted">{project.period}</p>
                <p className="mb-4 mt-3 flex-1 text-sm leading-relaxed text-body">
                  {project.description}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </ul>
              </li>
            ))}
          </Carousel>
          <Constellation story={stories.cobol} side="left" range="bottom-1/2 top-[600px]" />
          <Constellation story={stories.env} side="left" range="bottom-0 top-1/2" />
        </Section>

        <Section title="Want to work with me?" id="contact" story={stories.contact}>
          <div className={`${card} space-y-3 leading-relaxed text-body`}>
            <p>
              Send me an email at{" "}
              <a className="break-all text-accent underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              .
            </p>
            <p>
              Connect with me on{" "}
              <a className="text-accent underline-offset-4 hover:underline" href={profile.linkedin}>
                LinkedIn
              </a>
              .
            </p>
            <p>
              See what I&apos;m building on{" "}
              <a className="text-accent underline-offset-4 hover:underline" href={profile.github}>
                GitHub
              </a>
              .
            </p>
          </div>
        </Section>
      </main>
    </>
  );
}
