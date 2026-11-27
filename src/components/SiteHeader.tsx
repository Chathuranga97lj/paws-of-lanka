import Link from "next/link";

import { PawIcon } from "./icons";

const links = [
  { href: "/#about", label: "About us" },
  { href: "/#how", label: "How it works" },
  { href: "/#pets", label: "Meet the pets" },
  { href: "/#help", label: "Get involved" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 text-forest no-underline">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-marigold">
            <PawIcon className="h-[22px] w-[22px]" />
          </span>
          <span className="whitespace-nowrap font-display text-[19px] font-extrabold tracking-[-0.02em] sm:text-[22px]">
            Paws of Lanka
          </span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px] font-medium">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden text-[#33403d] no-underline transition-colors hover:text-forest md:inline"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#pets"
            className="whitespace-nowrap rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-forest-dark sm:px-5 sm:py-3 sm:text-[15px]"
          >
            Adopt now
          </Link>
        </div>
      </nav>
    </header>
  );
}
