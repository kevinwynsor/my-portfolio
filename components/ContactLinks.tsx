import { profile } from "@/constants/resume";

const logo = { fill: "currentColor" };
const outline = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const links = [
  {
    text: "Email me at",
    label: profile.email,
    href: `mailto:${profile.email}`,
    newTab: false,
    style: outline,
    icon: "M4.500 5h15A1.500 1.500 0 0 1 21 6.500v11a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500v-11A1.500 1.500 0 0 1 4.500 5Zm-1 1.500 8.500 7 8.500-7",
  },
  {
    text: "Connect with me",
    label: "LinkedIn",
    href: profile.linkedin,
    newTab: true,
    style: logo,
    icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    text: "See what I'm building",
    label: "GitHub",
    href: profile.github,
    newTab: true,
    style: logo,
    icon: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  },
];

/** Email, LinkedIn and GitHub side by side; stacked on phones. */
export default function ContactLinks() {
  return (
    <ul className="grid divide-y divide-line/15 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {links.map(({ text, label, href, newTab, style, icon }) => (
        <li key={label}>
          <a
            href={href}
            {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
            className="group flex h-full flex-col items-center rounded-lg px-3 py-6 text-sm text-body sm:py-3"
          >
            <svg
              viewBox="0 0 24 24"
              className="mb-4 h-8 w-8 overflow-visible text-ink transition-colors group-hover:text-accent"
              aria-hidden="true"
              {...style}
            >
              <path d={icon} />
            </svg>
            <span>{text}</span>
            <span className="mt-1 text-accent underline decoration-accent/50 underline-offset-4 group-hover:decoration-accent">
              {label}
            </span>
            {newTab && <span className="sr-only"> (opens in new tab)</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
