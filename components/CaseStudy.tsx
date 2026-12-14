import type { CaseStudy } from "@/constants/resume";

/** Problem and role, always visible. */
export function CaseStudyIntro({ study }: { study: CaseStudy }) {
  return (
    <dl className="mb-5 grid gap-x-4 gap-y-2 text-sm leading-relaxed sm:grid-cols-[5rem_1fr]">
      <dt className="font-medium text-ink">Problem</dt>
      <dd className="text-body">{study.problem}</dd>
      <dt className="mt-2 font-medium text-ink sm:mt-0">My role</dt>
      <dd className="text-body">{study.role}</dd>
    </dl>
  );
}

/** "How I built it", opens on click. Works without JavaScript. */
export function CaseStudyDetails({ project, study }: { project: string; study: CaseStudy }) {
  return (
    <details className="group mt-5 rounded-xl border border-line/10">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
        <span>
          How I built it<span className="sr-only">: {project}</span>
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="space-y-5 px-4 pb-5 pt-2 text-sm leading-relaxed text-body">
        {study.build.map(({ title, text }) => (
          <div key={title}>
            <h4 className="mb-1 font-medium text-ink">{title}</h4>
            <p>{text}</p>
          </div>
        ))}
        <div className="border-t border-line/10 pt-5">
          <h4 className="mb-2 font-medium text-ink">Starred features</h4>
          <ul className="list-['★__'] space-y-1 pl-5 marker:text-accent">
            {study.features.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </details>
  );
}
