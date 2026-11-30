import {
  ArrowRightIcon,
  CheckIcon,
  HomeIcon,
  KittenIllustration,
  PuppyIllustration,
} from "./icons";

const promises = ["Vaccinated & dewormed", "Vet checked", "Free adoption, island-wide"];

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-14 px-6 pb-22 pt-18"
    >
      <div className="enter flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <span className="inline-flex items-center gap-2 self-start rounded-full bg-butter px-3.5 py-2 text-sm font-semibold text-[#6b4a06]">
          <span className="h-2 w-2 rounded-full bg-[#d98e04]" />
          Ayubowan · Free &amp; open to everyone
        </span>
        <h1 className="m-0 font-display text-[clamp(44px,6vw,76px)] font-extrabold leading-none tracking-[-0.035em] text-ink">
          Every street paw deserves a <span className="text-leaf">loving home.</span>
        </h1>
        <p className="m-0 max-w-[540px] text-[19px] leading-relaxed text-muted">
          A free, community platform where anyone in Sri Lanka can help street puppies and
          kittens find families who will love them for life. No fees, no donations — just
          kind people looking out for them.
        </p>
        <div className="mt-2 flex flex-wrap gap-3.5">
          <a
            href="#pets"
            className="inline-flex items-center gap-2.5 rounded-full bg-forest px-7 py-4 font-semibold text-white no-underline transition-colors hover:bg-forest-dark"
          >
            Meet the puppies &amp; kittens
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href="#help"
            className="rounded-full border-[1.5px] border-[#d9cfbd] bg-white px-7 py-4 font-semibold text-ink no-underline transition-colors hover:border-forest"
          >
            How you can help
          </a>
        </div>
        <ul className="mt-4 flex list-none flex-wrap gap-7 p-0 text-sm text-muted">
          {promises.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckIcon className="h-[18px] w-[18px] text-leaf" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="enter enter-delay relative h-[500px] min-w-0 flex-[1_1_420px]">
        <div className="absolute inset-y-0 left-10 right-0 rounded-[40px] bg-forest" />
        <div className="bob absolute left-0 top-12 flex h-[300px] w-[64%] items-center justify-center rounded-[32px] bg-marigold text-[#3a2a05] shadow-[0_24px_48px_rgb(11_46_41/0.25)]">
          <PuppyIllustration className="h-[200px] w-[200px]" />
        </div>
        <div className="bob bob-2 absolute bottom-10 right-6 flex h-[260px] w-[56%] items-center justify-center rounded-[32px] bg-cream text-ink shadow-[0_24px_48px_rgb(11_46_41/0.25)]">
          <KittenIllustration className="h-[170px] w-[170px]" />
        </div>
        <div className="bob bob-3 absolute bottom-7 left-6 flex items-center gap-3 rounded-[20px] bg-white px-5 py-4 shadow-[0_16px_32px_rgb(11_46_41/0.18)]">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-forest">
            <HomeIcon className="h-[22px] w-[22px]" />
          </span>
          <span className="flex flex-col gap-0.5">
            <strong className="text-[15px] text-ink">From the street to the sofa</strong>
            <span className="text-[13px] text-[#5a6764]">Colombo · Kandy · Galle &amp; beyond</span>
          </span>
        </div>
      </div>
    </section>
  );
}
