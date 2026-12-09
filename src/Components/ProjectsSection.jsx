import { ArrowUpRight, Github, Lock } from "lucide-react";
import { Fragment } from "react";
import { useInView } from "@/lib/useInView";
import { SectionHeading } from "./SectionHeading";
import xponentSmall from "@/assets/projects/xponent-960.webp";
import xponentLarge from "@/assets/projects/xponent-1600.webp";
import spotterSmall from "@/assets/projects/spotter-960.webp";
import spotterLarge from "@/assets/projects/spotter-1600.webp";
import weatherSmall from "@/assets/projects/weather-960.webp";
import weatherLarge from "@/assets/projects/weather-1600.webp";

const projects = [
  {
    id: "xponent",
    name: "Xponent",
    kind: "Personal finance",
    color: "#7c6cff",
    tagline: "Every holding. Every currency. One honest number.",
    description:
      "A wealth tracker for investing across brokers and currencies. Xponent turns trades, transfers and balances into one net worth in USD, SGD and MYR, and shows how well the money is actually doing.",
    highlights: [
      {
        title: "Returns that tell the truth",
        text: "Money-weighted (XIRR) returns, compared with buying an ETF such as SPY on the same dates.",
      },
      {
        title: "Three currencies, no guessing",
        text: "Net worth on ECB reference rates, with every missing price or rate flagged instead of quietly estimated.",
      },
      {
        title: "On the web and on iPhone",
        text: "Daily closing prices with visible freshness, plus an installable iPhone app built with Expo.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "React Native"],
    image: {
      small: xponentSmall,
      large: xponentLarge,
      largeWidth: 1600,
      alt: "Xponent's Overview page in dark mode: net worth of S$36,527.00, US$28,241.51 and RM116,991.60, with cards for investments, returns, cash and savings.",
    },
    address: "xponent-f5bb9f.vercel.app",
    liveUrl: "https://xponent-f5bb9f.vercel.app",
    demoUrl: "https://xponent-f5bb9f.vercel.app/demo",
    signUpUrl: "https://xponent-f5bb9f.vercel.app/register",
    note: "The demo opens a shared sample portfolio, no sign-up needed.",
  },
  {
    id: "spotter",
    name: "Spotter",
    kind: "Business software",
    color: "#ff6b2c",
    tagline: "The business side of personal training, in one place.",
    description:
      "Spotter replaced a personal trainer's Google Sheet with an app for trainees, session packages, attendance, payments and expenses, and it reports how the business is doing on any device.",
    highlights: [
      {
        title: "One balance everywhere",
        text: "Sessions draw from packages oldest-first inside PostgreSQL, so every screen shows the same balance.",
      },
      {
        title: "A faithful migration",
        text: "A spreadsheet import that reproduced all 75 package balances from the original sheet exactly.",
      },
      {
        title: "Isolated by design",
        text: "Row-level security and composite foreign keys keep each account's records separate.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Playwright"],
    image: {
      small: spotterSmall,
      large: spotterLarge,
      largeWidth: 1600,
      alt: "Spotter's Today page for a sample business: revenue, sessions, active trainees and outstanding payments, today's three sessions, quick logging for each trainee and a list of items that need attention.",
    },
    address: "spotter-1f47e4.vercel.app",
    liveUrl: "https://spotter-1f47e4.vercel.app",
    demoUrl: "https://spotter-1f47e4.vercel.app/demo",
    signUpUrl: "https://spotter-1f47e4.vercel.app/signup",
    note: "The demo opens a shared sample business, no sign-up needed.",
  },
  {
    id: "weather",
    name: "Weather App",
    kind: "Health and weather",
    color: "#9333ea",
    tagline: "Weather and air quality for people living with asthma.",
    description:
      "TaWES (Treat Asthma Weather Experience System) pairs local weather with air quality so people with asthma can plan their day. Built in 2023 with a teammate.",
    highlights: [
      {
        title: "Weather meets air quality",
        text: "Current conditions, hourly and 7-day forecasts, and AQI with PM2.5, PM10 and NO₂.",
      },
      {
        title: "Asthma control over time",
        text: "The GINA asthma control test, with results saved to your account and charted.",
      },
      {
        title: "Shaped with clinicians",
        text: "Developed with doctors from University Malaya Medical Centre, with a user satisfaction rate above 85%.",
      },
    ],
    stack: ["React", "Tailwind CSS", "Firebase", "OpenWeather API", "Chart.js"],
    image: {
      small: weatherSmall,
      large: weatherLarge,
      largeWidth: 1600,
      alt: "The Weather App for Cyberjaya, Malaysia: 27°C and cloudy, with air quality readings for AQI, PM2.5, PM10 and NO₂ and the sunrise, sunset, high and low.",
    },
    address: "wilsoncxx.github.io/weather-app",
    liveUrl: "https://wilsoncxx.github.io/weather-app/",
    sourceUrl: "https://github.com/wilsoncxx/weather-app",
    note: "Create a free account to try it.",
  },
];

const ExternalLink = ({ href, className, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className={className}>
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const BrowserWindow = ({ address, image }) => (
  <div className="translate-y-2 overflow-hidden rounded-t-xl border border-b-0 border-line bg-surface shadow-[var(--shadow-window)] transition-transform duration-700 ease-out-soft group-hover:translate-y-0 sm:rounded-t-2xl">
    <div
      className="flex h-8 items-center gap-3 border-b border-line bg-raised px-3 sm:h-10 sm:px-4"
      aria-hidden="true"
    >
      <div className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
        <span className="size-2.5 rounded-full bg-ink/15" />
      </div>
      <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-canvas px-3 py-0.5 font-mono text-[0.6875rem] text-ink-3 sm:py-1">
        <Lock className="size-2.5 shrink-0" />
        <span className="truncate">{address}</span>
      </div>
      <div className="hidden w-[2.625rem] sm:block" />
    </div>
    <img
      src={image.large}
      srcSet={`${image.small} 960w, ${image.large} ${image.largeWidth}w`}
      sizes="(min-width: 68rem) 56rem, 92vw"
      width="1600"
      height="1000"
      alt={image.alt}
      loading="lazy"
      decoding="async"
      className="block aspect-[16/10] h-auto w-full object-cover object-top"
    />
  </div>
);

const ProjectCard = ({ project, index }) => {
  const { ref, isInView } = useInView({ threshold: 0.08 });
  const titleId = `${project.id}-title`;

  return (
    <article ref={ref} data-visible={isInView ? "true" : "false"} aria-labelledby={titleId}>
      <div
        className="reveal group overflow-hidden rounded-[1.75rem] border border-line bg-surface"
        style={{ "--project": project.color }}
      >
        <div className="flex flex-col gap-7 px-6 pt-7 sm:px-10 sm:pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:px-14 lg:pt-14">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-2">
              <span
                className="size-2 rounded-full"
                style={{ background: project.color }}
                aria-hidden="true"
              />
              {String(index + 1).padStart(2, "0")} · {project.kind}
            </p>
            <h3
              id={titleId}
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.5rem] sm:leading-tight"
            >
              {project.name}
            </h3>
            <p className="mt-2 text-lg leading-snug text-pretty text-ink sm:text-xl">
              {project.tagline}
            </p>
            <p className="mt-4 leading-relaxed text-pretty text-ink-2">{project.description}</p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
            <ExternalLink href={project.demoUrl ?? project.liveUrl} className="btn btn-primary">
              {project.demoUrl ? "Try the demo" : "Open live app"}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ExternalLink>
            {project.signUpUrl ? (
              <ExternalLink href={project.signUpUrl} className="text-link text-sm">
                Create an account
              </ExternalLink>
            ) : null}
            {project.sourceUrl ? (
              <ExternalLink href={project.sourceUrl} className="text-link text-sm">
                <Github className="size-4" aria-hidden="true" />
                Source code
              </ExternalLink>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-3">
                <Lock className="size-3.5" aria-hidden="true" />
                Private repository
              </span>
            )}
          </div>
        </div>

        <div className="project-stage mt-6 px-3 pt-8 sm:mt-8 sm:px-10 sm:pt-12 lg:px-20 lg:pt-14">
          <BrowserWindow address={project.address} image={project.image} />
        </div>
      </div>

      <div
        className="reveal mt-8 grid gap-6 sm:mt-10 sm:grid-cols-3 sm:gap-8"
        style={{ "--delay": "80ms" }}
      >
        {project.highlights.map((highlight) => (
          <div key={highlight.title} className="border-t border-line pt-5">
            <h4 className="text-[0.9375rem] font-medium text-ink">{highlight.title}</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-pretty text-ink-2">
              {highlight.text}
            </p>
          </div>
        ))}
      </div>

      <div
        className="reveal mt-6 flex flex-col gap-2 text-ink-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        style={{ "--delay": "120ms" }}
      >
        <p className="font-mono text-xs leading-relaxed">
          <span className="sr-only">Built with </span>
          {project.stack.map((tech, techIndex) =>
            techIndex < project.stack.length - 1 ? (
              <Fragment key={tech}>
                <span className="whitespace-nowrap">{tech} ·</span>{" "}
              </Fragment>
            ) : (
              <span key={tech} className="whitespace-nowrap">
                {tech}
              </span>
            ),
          )}
        </p>
        <p className="shrink-0 text-sm">{project.note}</p>
      </div>
    </article>
  );
};

export const ProjectsSection = () => {
  const { ref, isInView } = useInView();

  return (
    <section id="work" className="shell py-24 sm:py-32">
      <div ref={ref} data-visible={isInView ? "true" : "false"}>
        <SectionHeading label="selected work" title="Three products, all live.">
          Each began with a real problem: a spreadsheet that couldn&apos;t keep
          up, a question about my own money, and a health condition that
          depends on the air outside.
        </SectionHeading>
      </div>

      <div className="mt-14 space-y-28 sm:mt-20 sm:space-y-36">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};
