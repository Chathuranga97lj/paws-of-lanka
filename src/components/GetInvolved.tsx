import { SectionHeading } from "./SectionHeading";

const ways = [
  {
    title: "Foster a little one",
    text: "Open your home for a few weeks. We cover food and vet bills — you give the cuddles.",
    cta: "Become a foster",
  },
  {
    title: "Donate",
    text: "Every rupee goes to vaccines, sterilisation, food and emergency treatment for rescued animals.",
    cta: "Give today",
  },
  {
    title: "Report a street animal",
    text: "Seen a puppy or kitten in need? Send us a photo and location and our volunteers will help.",
    cta: "Report now",
  },
];

export function GetInvolved() {
  return (
    <section id="help" className="bg-butter">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-22">
        <SectionHeading
          eyebrow="Can’t adopt right now?"
          title="There are other ways to save a life"
          eyebrowClassName="text-[#8a5700]"
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
          {ways.map((way) => (
            <div key={way.title} className="card pop flex flex-col gap-3.5 rounded-[28px] bg-white p-8">
              <h3 className="m-0 text-[22px] font-bold text-ink">{way.title}</h3>
              <p className="m-0 flex-grow leading-relaxed text-body">{way.text}</p>
              {/* TODO: link to the real foster / donate / report pages */}
              <a href="#help" className="text-[15px] font-semibold text-forest hover:text-forest-dark">
                {way.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
