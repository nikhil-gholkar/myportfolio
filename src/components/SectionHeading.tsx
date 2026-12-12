type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  dark?: boolean;
};

export default function SectionHeading({
  label,
  title,
  description,
  dark = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span
          className={`h-px w-8 ${dark ? "bg-brand-400" : "bg-brand-600"}`}
          aria-hidden="true"
        />
        <span
          className={`font-mono text-xs font-medium tracking-[0.18em] uppercase ${
            dark ? "text-brand-400" : "text-brand-700"
          }`}
        >
          {label}
        </span>
      </div>
      <h2
        className={`mt-4 text-2xl font-semibold tracking-tight sm:text-3xl ${
          dark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 text-[15px] leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
