import Image from "next/image";
import Link from "next/link";

import type { Pet } from "@/data/pets";
import { PinIcon } from "./icons";
import { MeetPetButton } from "./MeetPetButton";

export function PetCard({ pet }: { pet: Pet }) {
  const kindLabel = pet.kind === "dog" ? "Puppy" : "Kitten";

  return (
    <article className="card pop flex flex-col overflow-hidden rounded-[28px] border border-line bg-white">
      <div className="relative h-60 overflow-hidden bg-sand">
        <Image
          src={pet.photo}
          alt={`${pet.name}, a ${pet.colour.toLowerCase()} ${kindLabel.toLowerCase()} waiting for adoption`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
          placeholder="blur"
          className="photo object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[70px] bg-gradient-to-t from-ink/35 to-transparent"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white/90 px-3 py-1.5 text-[13px] font-semibold text-ink">
          {kindLabel}
        </span>
      </div>

      <div className="flex flex-grow flex-col gap-3 px-5.5 pb-6 pt-5.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="m-0 font-display text-[26px] font-bold tracking-[-0.02em] text-ink">
            <Link href={`/pets/${pet.id}`} className="text-ink no-underline hover:text-forest">
              {pet.name}
            </Link>
          </h3>
          <span className="text-sm text-[#5a6764]">{pet.sex}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[13px] font-medium">
          <span className="rounded-lg bg-sand px-2.5 py-1 text-[#4a3b1e]">{pet.age}</span>
          <span className="rounded-lg bg-sand px-2.5 py-1 text-[#4a3b1e]">{pet.colour}</span>
          <span className="rounded-lg bg-mint px-2.5 py-1 text-[#0b4a41]">{pet.health}</span>
        </div>
        <p className="m-0 flex-grow text-[15px] leading-[1.55] text-body">{pet.story}</p>
        <div className="flex items-center gap-1.5 text-sm text-muted">
          <PinIcon className="h-4 w-4" />
          {pet.location}
        </div>
        <MeetPetButton
          pet={{
            id: pet.id,
            name: pet.name,
            kind: pet.kind,
            location: pet.location,
            photo: pet.photo,
            contact: pet.contact,
          }}
          className="mt-1 cursor-pointer rounded-full border-0 bg-forest px-4.5 py-3.5 text-center text-[15px] font-semibold text-white transition-colors hover:bg-forest-dark"
        />
      </div>
    </article>
  );
}
