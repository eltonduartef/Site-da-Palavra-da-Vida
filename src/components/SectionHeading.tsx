export default function SectionHeading({
  eyebrow,
  title,
  sub,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-3 ${alignCls}`}>
      <span
        className={`inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          dark ? "text-gold-300" : "text-gold-700"
        }`}
      >
        <span className="h-px w-8 bg-gold-500/70" aria-hidden />
        {eyebrow}
        {align === "center" && <span className="h-px w-8 bg-gold-500/70" aria-hidden />}
      </span>
      <h2
        className={`font-display text-4xl sm:text-5xl font-semibold leading-[1.05] tracking-tight ${
          dark ? "text-cream" : "text-pine-950"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`max-w-2xl text-base leading-relaxed ${
            dark ? "text-cream/75" : "text-pine-800"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
