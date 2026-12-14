import { Analytics } from "@vercel/analytics/next";
import Carousel from "@/components/Carousel";
import Constellation from "@/components/Constellation";
import Screenshots from "@/components/Screenshots";
import StarryNight, { Moon } from "@/components/StarryNight";
import {
  awards,
  education,
  experience,
  languages,
  profile,
  projects,
  skills,
  stories,
  type Story,
} from "@/constants/resume";

const nav = ["About", "Projects", "Experience", "Skills", "Contact"];

const card = "rounded-2xl border border-white/10 bg-[#0b1628]/80 p-6 backdrop-blur-sm";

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
      <h2 className="mb-8 font-serif text-3xl text-[#e8eeff]">{title}</h2>
      {children}
      {story && <Constellation story={story} side={side} />}
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-[#3d4a99] bg-[#1a1f5e]/60 px-3 py-1 text-xs text-[#c8d4f0]">
      {children}
    </li>
  );
}

export default function Portfolio() {
  return (
    <>
      <Analytics />
      <StarryNight />

      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#020510]/70 backdrop-blur-sm">
        <nav
          aria-label="Sections"
          className="mx-auto flex max-w-3xl gap-x-5 overflow-x-auto px-4 py-4 text-sm text-[#a9b8d8] sm:justify-end"
        >
          {nav.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="whitespace-nowrap transition-colors hover:text-[#F4D58D]"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      <div className="relative flex min-h-[calc(100svh-53px)] items-center px-4">
        <Moon />
        <div className="relative mx-auto w-full max-w-3xl animate-fadeUp">
          <p className="mb-4 text-xs uppercase tracking-[0.18em] text-[#a9b8d8]">
            {profile.role}
          </p>
          <h1 className="font-serif text-5xl leading-tight text-[#e8eeff] sm:text-7xl">
            {profile.name}
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl border border-[#3d4a99] bg-[#1a1f5e] px-7 py-3 text-sm tracking-widest text-[#c8d4f0] transition-all duration-300 hover:-translate-y-px hover:border-[#6b7ee8] hover:bg-[#222880] hover:text-[#e8eeff] hover:shadow-[0_4px_24px_rgba(80,100,220,0.25)]"
            >
              View projects
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-xl border border-white/15 px-7 py-3 text-sm tracking-widest text-[#c8d4f0] transition-colors hover:border-[#F4D58D] hover:text-[#F4D58D]"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-3xl px-4 pb-10 xl:pb-20">
        <Section title="About" story={stories.about}>
          <p className={`${card} leading-relaxed text-[#c8d4f0]`}>{profile.summary}</p>
        </Section>

        <Section title="Projects" story={stories.projects} side="right">
          <div className="space-y-5">
            {featuredProjects.map((project) => (
              <article key={project.name} className={card}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium text-[#e8eeff]">{project.name}</h3>
                  <p className="text-sm text-[#a9b8d8]">{project.period}</p>
                </div>
                <p className="mb-4 mt-4 text-sm leading-relaxed text-[#c8d4f0]">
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
                  className="mt-5 inline-block text-sm text-[#F4D58D] underline-offset-4 hover:underline"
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
                <h4 className="font-medium text-[#e8eeff]">{project.name}</h4>
                <p className="mt-1 text-xs text-[#a9b8d8]">{project.period}</p>
                <p className="mb-4 mt-3 flex-1 text-sm leading-relaxed text-[#c8d4f0]">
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
        </Section>

        <Section title="Experience" story={stories.experience}>
          <ol className="space-y-5">
            {experience.map((job) => (
              <li key={job.company} className={card}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-medium text-[#e8eeff]">
                    {job.title} <span className="text-[#F4D58D]">· {job.company}</span>
                  </h3>
                  <p className="text-sm text-[#a9b8d8]">{job.period}</p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#c8d4f0]">{job.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Skills" story={stories.skills} side="right">
          <dl className={`${card} space-y-5`}>
            {skills.map(({ group, items }) => (
              <div key={group}>
                <dt className="mb-2 text-sm text-[#a9b8d8]">{group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Want to work with me?" id="contact" story={stories.contact}>
          <div className={`${card} space-y-3 leading-relaxed text-[#c8d4f0]`}>
            <p>
              Send me an email at{" "}
              <a className="break-all text-[#F4D58D] underline-offset-4 hover:underline" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              .
            </p>
            <p>
              Connect with me on{" "}
              <a className="text-[#F4D58D] underline-offset-4 hover:underline" href={profile.linkedin}>
                LinkedIn
              </a>
              .
            </p>
            <p>
              See what I&apos;m building on{" "}
              <a className="text-[#F4D58D] underline-offset-4 hover:underline" href={profile.github}>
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
