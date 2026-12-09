import { ArrowDown, Download } from "lucide-react";
import { resumeHref } from "@/lib/contact";

const facts = [
  { label: "Now", value: "Software Engineer, Meiban", detail: "Singapore, since June 2024" },
  { label: "Education", value: "BSc Computer Science", detail: "First-class honours, Multimedia University" },
  { label: "Based in", value: "Singapore and Malaysia", detail: "Speaks English, Mandarin and Malay" },
];

export const HeroSection = () => {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="hero-backdrop absolute inset-0 -z-10" aria-hidden="true" />

      <div className="shell pt-36 pb-20 sm:pt-48 sm:pb-28">
        <p
          className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-3.5 pl-3 text-[0.8125rem] text-ink-2 backdrop-blur-sm"
          style={{ "--delay": "0ms" }}
        >
          <span className="size-2 rounded-full bg-mark ring-4 ring-mark/20" aria-hidden="true" />
          Open to software engineering roles
        </p>

        <h1
          className="rise mt-7 max-w-5xl text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-7xl lg:text-[5.5rem]"
          style={{ "--delay": "80ms" }}
        >
          <span className="text-ink-3">I turn messy, real‑world workflows</span>{" "}
          into software people rely on.
        </h1>

        <p
          className="rise mt-8 max-w-[38rem] text-lg leading-relaxed text-pretty text-ink-2 sm:text-xl sm:leading-relaxed"
          style={{ "--delay": "160ms" }}
        >
          I&apos;m Wilson Cho, a software engineer at Meiban International in
          Singapore, modernising enterprise planning systems with C#, .NET and
          Flutter. On my own time I build full-stack products, owning everything
          from the data model to the last pixel.
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center gap-3"
          style={{ "--delay": "240ms" }}
        >
          <a href="#work" className="btn btn-primary">
            View my work
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a href={resumeHref} download className="btn btn-secondary">
            <Download className="size-4" aria-hidden="true" />
            Download résumé
          </a>
        </div>

        <dl
          className="rise mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-24 sm:grid-cols-3"
          style={{ "--delay": "320ms" }}
        >
          {facts.map((fact) => (
            <div key={fact.label} className="bg-canvas/90 px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5">
              <dt className="eyebrow">{fact.label}</dt>
              <dd className="mt-1.5 font-medium text-ink">{fact.value}</dd>
              <dd className="text-sm text-ink-3">{fact.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
