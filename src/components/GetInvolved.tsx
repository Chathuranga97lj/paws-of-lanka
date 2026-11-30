import { project } from "@/lib/project";
import { SectionHeading } from "./SectionHeading";

const ways = [
  {
    title: "Foster a little one",
    text: "Open your home for a few weeks while a puppy or kitten waits for their forever family.",
    cta: "Become a foster",
    href: "#help", // TODO: link to a foster sign-up form
  },
  {
    title: "Report a street animal",
    text: "Seen a puppy or kitten in need? Share a photo and location so the community can help.",
    cta: "Report now",
    href: "#help", // TODO: link to a report form
  },
  {
    title: "Spread the word",
    text: "Share a pet’s page with friends and family on WhatsApp or Facebook — one share can find a home.",
    cta: "Meet the pets",
    href: "/#pets",
  },
  {
    title: "Contribute to the project",
    text: "Paws of Lanka is free and open source. Developers and designers can help improve it on GitHub.",
    cta: "View on GitHub",
    href: project.repoUrl,
  },
];

export function GetInvolved() {
  return (
    <section id="help" className="bg-butter">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-22">
        <SectionHeading
          eyebrow="Can’t adopt right now?"
          title="Everyone can help — no money needed"
          eyebrowClassName="text-[#8a5700]"
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {ways.map((way) => (
            <div key={way.title} className="card pop flex flex-col gap-3.5 rounded-[28px] bg-white p-8">
              <h3 className="m-0 text-[22px] font-bold text-ink">{way.title}</h3>
              <p className="m-0 flex-grow leading-relaxed text-body">{way.text}</p>
              <a href={way.href} className="text-[15px] font-semibold text-forest hover:text-forest-dark">
                {way.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
