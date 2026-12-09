import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import {
  contactEmailHref,
  githubUrl,
  linkedinUrl,
  phoneNumbers,
  recipientEmail,
  resumeHref,
  webmailLinks,
} from "@/lib/contact";
import { useInView } from "@/lib/useInView";
import { SectionHeading } from "./SectionHeading";

const copyStates = {
  idle: { label: "Copy email", announcement: "" },
  copied: { label: "Copied", announcement: "Email address copied" },
  failed: {
    label: "Couldn't copy",
    announcement: "Couldn't copy. Select the email address to copy it.",
  },
};

const CopyEmailButton = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2400);
    return () => clearTimeout(timer);
  }, [status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipientEmail);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        className="btn btn-secondary"
        aria-label="Copy email address"
      >
        {status === "copied" ? (
          <Check className="size-4 text-accent" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        <span aria-hidden="true">{copyStates[status].label}</span>
      </button>
      <span className="sr-only" role="status">
        {copyStates[status].announcement}
      </span>
    </>
  );
};

const NewTabLink = ({ href, children, className = "" }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`inline-flex items-center gap-1 text-ink transition-colors hover:text-accent ${className}`}
  >
    {children}
    <ArrowUpRight className="size-3.5 text-ink-3" aria-hidden="true" />
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

const DetailRow = ({ label, children }) => (
  <div className="grid gap-1.5 py-5 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
    <dt className="eyebrow sm:leading-6">{label}</dt>
    <dd className="space-y-1.5">{children}</dd>
  </div>
);

export const ContactSection = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="contact"
      ref={ref}
      data-visible={isInView ? "true" : "false"}
      className="shell py-24 sm:py-32"
    >
      <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-line bg-surface">
        <div
          className="contact-glow absolute inset-0 -z-10"
          aria-hidden="true"
        />

        <div className="grid lg:grid-cols-[1.3fr_1fr]">
          <div className="px-6 py-10 sm:px-12 sm:py-14">
            <SectionHeading label="contact" title="Let's build something together.">
              I&apos;m open to software engineering roles and interesting
              projects. Email is the best way to reach me.
            </SectionHeading>

            <div className="reveal mt-10" style={{ "--delay": "80ms" }}>
              <a
                href={contactEmailHref}
                className="text-[clamp(1.125rem,5.6vw,2rem)] font-medium tracking-[-0.025em] text-ink underline decoration-line decoration-2 underline-offset-[10px] transition-colors duration-200 [overflow-wrap:anywhere] hover:decoration-accent"
              >
                {recipientEmail}
              </a>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={contactEmailHref} className="btn btn-primary">
                  <Mail className="size-4" aria-hidden="true" />
                  Email me
                </a>
                <CopyEmailButton />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-3">
                No email app on this device? Write from{" "}
                {webmailLinks.map((link, index) => (
                  <span key={link.name}>
                    {index > 0 ? " or " : null}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-ink-2 underline decoration-line underline-offset-4 hover:text-ink hover:decoration-accent"
                    >
                      {link.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </span>
                ))}{" "}
                in your browser.
              </p>
            </div>
          </div>

          <dl
            className="reveal divide-y divide-line border-t border-line px-6 py-4 sm:px-12 lg:border-t-0 lg:border-l lg:py-12"
            style={{ "--delay": "160ms" }}
          >
            <DetailRow label="Phone">
              {phoneNumbers.map((phone) => (
                <p key={phone.href} className="flex flex-wrap items-baseline gap-x-2">
                  <a href={phone.href} className="text-ink transition-colors hover:text-accent">
                    {phone.label}
                  </a>
                  <span className="text-sm text-ink-3">{phone.country}</span>
                </p>
              ))}
            </DetailRow>

            <DetailRow label="WhatsApp">
              {phoneNumbers
                .filter((phone) => phone.whatsapp)
                .map((phone) => (
                  <p key={phone.whatsapp}>
                    <NewTabLink href={phone.whatsapp}>Message {phone.label}</NewTabLink>
                  </p>
                ))}
            </DetailRow>

            <DetailRow label="Profiles">
              <p>
                <NewTabLink href={linkedinUrl}>LinkedIn</NewTabLink>
              </p>
              <p>
                <NewTabLink href={githubUrl}>GitHub</NewTabLink>
              </p>
            </DetailRow>

            <DetailRow label="Résumé">
              <p>
                <a
                  href={resumeHref}
                  download
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                >
                  Download PDF
                  <Download className="size-3.5 text-ink-3" aria-hidden="true" />
                </a>
              </p>
            </DetailRow>

            <DetailRow label="Based in">
              <p className="text-ink">Singapore and Malaysia</p>
            </DetailRow>
          </dl>
        </div>
      </div>
    </section>
  );
};
