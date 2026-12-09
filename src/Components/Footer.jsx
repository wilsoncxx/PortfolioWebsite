import { ArrowUp } from "lucide-react";
import { contactEmailHref, githubUrl, linkedinUrl } from "@/lib/contact";
import { LogoMark, Wordmark } from "./Logo";

const profileLinks = [
  { name: "LinkedIn", href: linkedinUrl },
  { name: "GitHub", href: githubUrl },
];

export const Footer = () => (
  <footer className="border-t border-line">
    <div className="shell flex flex-col gap-6 py-10 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <LogoMark className="size-7" />
        <p>
          <Wordmark className="text-sm text-ink" />
          <span className="mx-2" aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()} Wilson Cho</span>
        </p>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {profileLinks.map((link) => (
          <a key={link.name} href={link.href} target="_blank" rel="noreferrer" className="hover:text-ink">
            {link.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
        <a href={contactEmailHref} className="hover:text-ink">
          Email
        </a>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-ink">
          Back to top
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </nav>
    </div>
  </footer>
);
