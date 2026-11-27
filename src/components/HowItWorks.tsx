import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Find your match",
    text: "Browse our puppies and kittens below and tap “I want to adopt” on the one that steals your heart.",
  },
  {
    title: "Meet & greet",
    text: "We’ll call you for a friendly chat and arrange a visit with the foster family near you.",
  },
  {
    title: "Welcome home",
    text: "Take your new friend home with their vet records — and our support whenever you need it.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 pb-10 pt-24">
      <SectionHeading eyebrow="How adoption works" title="Three simple steps to bring one home" />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6 p-0">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="pop flex flex-col gap-3.5 rounded-[28px] border border-line bg-white p-8"
          >
            <span className="font-display text-[40px] font-extrabold text-[#e0a126]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="m-0 text-[21px] font-bold text-ink">{step.title}</h3>
            <p className="m-0 leading-relaxed text-body">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
