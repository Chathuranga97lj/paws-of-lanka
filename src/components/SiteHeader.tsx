import { PawIcon } from "./icons";

const links = [
  { href: "#about", label: "About us" },
  { href: "#how", label: "How it works" },
  { href: "#pets", label: "Meet the pets" },
  { href: "#help", label: "Get involved" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 text-forest no-underline">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-marigold">
            <PawIcon className="h-[22px] w-[22px]" />
          </span>
          <span className="font-display text-[22px] font-extrabold tracking-[-0.02em]">
            Paws of Lanka
          </span>
        </a>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px] font-medium">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#33403d] no-underline transition-colors hover:text-forest"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pets"
            className="rounded-full bg-forest px-5 py-3 font-semibold text-white no-underline transition-colors hover:bg-forest-dark"
          >
            Adopt now
          </a>
        </div>
      </nav>
    </header>
  );
}
