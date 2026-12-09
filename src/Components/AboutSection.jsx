import { useInView } from "@/lib/useInView";
import { SectionHeading } from "./SectionHeading";

const timeline = [
  {
    period: "Jun 2024 – now",
    role: "Software Engineer",
    place: "Meiban International · Singapore",
    summary:
      "Modernising enterprise planning and execution systems: Flutter front ends, C# and .NET APIs on SQL, role-based access control, audit tracking and real-time sync.",
  },
  {
    period: "Jul – Nov 2023",
    role: "Software Engineer",
    place: "E Stream Software (SQL Accounting) · Malaysia",
    summary:
      "OCR for accounting documents, and Flutter mobile features for Malaysia's LHDN e-Invoicing initiative.",
  },
  {
    period: "2020 – 2024",
    role: "BSc Computer Science (Hons)",
    place: "Multimedia University · Malaysia",
    summary: "First-class honours, CGPA 3.9 of 4.0, Dean's List.",
  },
];

const skillGroups = [
  {
    title: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "SQL", "Dart", "Java", "Python", "C++"],
  },
  {
    title: "Front end",
    items: ["React", "Next.js", "Flutter", "Tailwind CSS", "HTML & CSS", "Blazor"],
  },
  {
    title: "Back end & data",
    items: [".NET Core", "Entity Framework", "PostgreSQL", "SQL Server", "Supabase", "Firebase", "Spring Boot", "Kafka"],
  },
  {
    title: "Tools & practice",
    items: ["Git", "Azure DevOps", "CI/CD", "Linux", "Postman", "Playwright", "Vitest", "Claude Code", "LaTeX", "Mermaid"],
  },
];

export const AboutSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.08 });

  return (
    <section
      id="about"
      ref={ref}
      data-visible={isInView ? "true" : "false"}
      className="border-y border-line bg-surface"
    >
      <div className="shell py-24 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading label="about" title="A curious builder." />
            <div
              className="reveal mt-6 max-w-xl space-y-5 text-[1.0625rem] leading-relaxed text-pretty text-ink-2"
              style={{ "--delay": "80ms" }}
            >
              <p>
                I like taking an idea from &ldquo;what if&rdquo; to &ldquo;it
                works&rdquo;, and then making it fast, clear and dependable.
              </p>
              <p>
                At work I build enterprise systems with C#, .NET, SQL and
                Flutter, and I push for good testing habits and PostgreSQL. On my
                own products I reach for Next.js, TypeScript and Supabase, and
                pick up whatever else the problem needs.
              </p>
              <p>
                Outside of code I follow finance and investing, which is how
                Xponent started.
              </p>
            </div>
          </div>

          <div className="reveal" style={{ "--delay": "120ms" }}>
            <h3 className="eyebrow">Experience and education</h3>
            <ol className="mt-4 border-t border-line">
              {timeline.map((item) => (
                <li
                  key={item.place}
                  className="grid gap-1 border-b border-line py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                >
                  <p className="font-mono text-xs leading-6 text-ink-3">{item.period}</p>
                  <div>
                    <p className="font-medium text-ink">{item.role}</p>
                    <p className="text-sm text-ink-3">{item.place}</p>
                    <p className="mt-2 text-sm leading-relaxed text-pretty text-ink-2">
                      {item.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="reveal mt-20 sm:mt-24" style={{ "--delay": "160ms" }}>
          <h3 className="eyebrow">Toolkit</h3>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.title} className="bg-surface p-5 sm:p-6">
                <dt className="text-sm font-medium text-ink">{group.title}</dt>
                <dd className="mt-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[0.8125rem] text-ink-2"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
