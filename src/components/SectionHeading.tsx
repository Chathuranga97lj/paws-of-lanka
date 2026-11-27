type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  eyebrowClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  eyebrowClassName = "text-amber",
}: Props) {
  return (
    <div className="reveal flex max-w-[640px] flex-col gap-3">
      <span
        className={`text-sm font-semibold uppercase tracking-[0.12em] ${eyebrowClassName}`}
      >
        {eyebrow}
      </span>
      <h2 className="m-0 font-display text-[clamp(34px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink">
        {title}
      </h2>
      {intro && <p className="m-0 text-[17px] leading-relaxed text-body">{intro}</p>}
    </div>
  );
}
