import type { Metadata } from "next";
import { Suspense } from "react";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getPet, pets } from "@/data/pets";
import { PetDetails } from "./pet-details";

export async function generateStaticParams() {
  return pets.map((pet) => ({ id: pet.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/pets/[id]">): Promise<Metadata> {
  const { id } = await params;
  const pet = getPet(id);
  if (!pet) return {};

  const kind = pet.kind === "dog" ? "puppy" : "kitten";
  return {
    title: `Adopt ${pet.name}, a ${pet.age} old ${kind} in ${pet.location} — Paws of Lanka`,
    description: pet.story,
    openGraph: { images: [pet.photo.src] },
  };
}

// The header and footer are shared by every pet page, so they stay outside the
// Suspense boundary; only the part that reads the URL streams in per pet.
export default function PetPage({ params }: PageProps<"/pets/[id]">) {
  return (
    <>
      <SiteHeader />
      <main>
        <Suspense fallback={<PetDetailsSkeleton />}>
          <PetDetails params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

function PetDetailsSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading pet details"
      className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 pb-20 pt-10"
    >
      <div className="h-6 w-48 animate-pulse rounded-full bg-sand" />
      <div className="flex flex-wrap items-start gap-12">
        <div className="aspect-[4/3] min-w-0 flex-[1.1_1_440px] animate-pulse rounded-[32px] bg-sand" />
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
          <div className="h-4 w-24 animate-pulse rounded-full bg-sand" />
          <div className="h-16 w-56 animate-pulse rounded-2xl bg-sand" />
          <div className="h-5 w-full animate-pulse rounded-full bg-sand" />
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-[66px] animate-pulse rounded-2xl bg-sand" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
