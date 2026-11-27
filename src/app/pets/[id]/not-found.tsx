import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function PetNotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-[640px] flex-col items-center gap-5 px-6 py-32 text-center">
        <h1 className="m-0 font-display text-5xl font-extrabold tracking-[-0.03em] text-ink">
          We couldn’t find that pet
        </h1>
        <p className="m-0 text-lg leading-relaxed text-body">
          They may have already found their forever home. There are plenty of other puppies
          and kittens waiting to meet you.
        </p>
        <Link
          href="/#pets"
          className="rounded-full bg-forest px-7 py-4 font-semibold text-white no-underline hover:bg-forest-dark"
        >
          Meet the pets
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
