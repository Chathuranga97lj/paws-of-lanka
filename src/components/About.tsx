export function About() {
  return (
    <section id="about" className="bg-forest text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-14 px-6 py-22">
        <div className="reveal flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-marigold">
            Who we are
          </span>
          <h2 className="m-0 font-display text-[clamp(34px,4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
            Volunteers who couldn’t walk past them.
          </h2>
        </div>
        <div className="reveal flex min-w-0 flex-[1.3_1_480px] flex-col gap-4 text-lg leading-[1.7] text-[#d5e8e3]">
          <p className="m-0">
            Paws of Lanka is a volunteer-run, non-profit rescue in Sri Lanka. Thousands of
            puppies and kittens are born on our streets, temple grounds and beaches every
            year — many never get the chance to grow up safe and loved.
          </p>
          <p className="m-0">
            We take in the young, the sick and the abandoned, give them veterinary care, and
            keep them in foster homes until the right family comes along. Every adoption
            opens a space for the next little one waiting outside.
          </p>
          <p className="m-0 text-sm text-[#9cc4bb]">
            Registered non-profit · Reg. No. [YOUR REG. NO.]
          </p>
        </div>
      </div>
    </section>
  );
}
