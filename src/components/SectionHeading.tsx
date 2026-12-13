interface SectionHeadingProps {
  indexLabel: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  indexLabel,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`space-y-3 ${
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"
      }`}
    >
      <div
        className={`inline-flex items-center gap-2.5 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className="h-1.5 w-6 rounded-full bg-[#790B13]"
        />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FFF0DC]">
          {indexLabel}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5F2EE] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-[#B5B5BD] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
