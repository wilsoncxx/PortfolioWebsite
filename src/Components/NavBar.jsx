import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { resumeHref } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { LogoMark, Wordmark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "Work", id: "work" },
  { name: "About", id: "about" },
  { name: "Contact", id: "contact" },
];

const useActiveSection = (ids) => {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    const top = document.getElementById("top");
    const sections = [top, ...ids.map((id) => document.getElementById(id))].filter(Boolean);
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
};

const sectionIds = navItems.map((item) => item.id);

export const Navbar = () => {
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex h-14 max-w-[68rem] items-center justify-between gap-2 rounded-full border border-line/80 bg-canvas/75 pr-2 pl-3 shadow-[var(--shadow-pill)] backdrop-blur-xl backdrop-saturate-150 sm:pl-4">
        <a
          href="#top"
          className="flex items-center gap-2.5 rounded-full"
          aria-label="wilson.cxx, back to top"
        >
          <LogoMark className="size-8" />
          <Wordmark className="hidden sm:inline" />
        </a>

        <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1">
          {navItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-sm transition-colors duration-200 sm:px-3.5",
                  isActive ? "bg-raised text-ink" : "text-ink-2 hover:text-ink",
                )}
              >
                {item.name}
              </a>
            );
          })}

          <a
            href={resumeHref}
            download
            className="btn btn-primary btn-sm ml-1.5 hidden min-[460px]:inline-flex"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Résumé
          </a>
          <ThemeToggle className="ml-0.5" />
        </nav>
      </div>
    </header>
  );
};
