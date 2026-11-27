"use client";

import { useState } from "react";

import { pets, type PetKind } from "@/data/pets";
import { PetCard } from "./PetCard";
import { SectionHeading } from "./SectionHeading";

type Filter = "all" | PetKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All pets" },
  { id: "dog", label: "Puppies" },
  { id: "cat", label: "Kittens" },
];

function countFor(filter: Filter) {
  return filter === "all" ? pets.length : pets.filter((p) => p.kind === filter).length;
}

export function PetGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? pets : pets.filter((p) => p.kind === filter);

  return (
    <section id="pets" className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pb-24 pt-18">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Waiting for a home"
          title="Meet our puppies & kittens"
          intro="Each one is vet checked and living with a caring foster family while they wait for you."
        />
        <div
          role="group"
          aria-label="Filter pets"
          className="flex flex-wrap gap-2 rounded-full bg-sand p-1.5"
        >
          {filters.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 cursor-pointer rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors ${
                  active ? "bg-forest text-white" : "bg-transparent text-[#33403d] hover:bg-white/60"
                }`}
              >
                {f.label} ({countFor(f.id)})
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
        {visible.map((pet) => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
    </section>
  );
}
