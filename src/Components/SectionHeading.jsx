export const SectionHeading = ({ label, title, children }) => (
  <div className="reveal max-w-2xl">
    <p className="eyebrow">
      <span className="text-accent" aria-hidden="true">
        {"//"}
      </span>{" "}
      {label}
    </p>
    <h2 className="mt-3 text-[2.125rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
      {title}
    </h2>
    {children ? (
      <p className="mt-5 text-[1.0625rem] leading-relaxed text-pretty text-ink-2 sm:text-lg sm:leading-relaxed">
        {children}
      </p>
    ) : null}
  </div>
);
