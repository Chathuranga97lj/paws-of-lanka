import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeftIcon,
  CheckIcon,
  CrossIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/icons";
import { submitAdoptionRequest } from "@/app/actions/adopt";
import { AdoptionForm } from "@/components/AdoptionForm";
import { PetCard } from "@/components/PetCard";
import { formatPhone, getOtherPets, getPet } from "@/data/pets";

/** Everything on the pet page that depends on the URL. Rendered inside <Suspense>. */
export async function PetDetails({ params }: Pick<PageProps<"/pets/[id]">, "params">) {
  const { id } = await params;
  const pet = getPet(id);
  if (!pet) notFound();

  const kindLabel = pet.kind === "dog" ? "Puppy" : "Kitten";
  const pronoun = pet.sex === "Boy" ? "him" : "her";
  const others = getOtherPets(pet);

  const facts = [
    { label: "Age", value: pet.age },
    { label: "Sex", value: pet.sex },
    { label: "Colour", value: pet.colour },
    { label: "Health", value: pet.health },
    { label: "Foster home", value: pet.location },
    { label: "Adoption fee", value: "Free" },
  ];

  const goodWith = [
    { label: "Children", ok: pet.goodWith.kids },
    { label: "Dogs", ok: pet.goodWith.dogs },
    { label: "Cats", ok: pet.goodWith.cats },
  ];

  return (
    <>
      {/* Intro */}
      <section className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 pb-20 pt-10">
        <Link
          href="/#pets"
          className="inline-flex items-center gap-2 self-start text-[15px] font-semibold text-forest no-underline hover:text-forest-dark"
        >
          <ArrowLeftIcon className="h-[18px] w-[18px]" />
          All puppies &amp; kittens
        </Link>

        <div className="flex flex-wrap items-start gap-12">
          <div className="enter relative aspect-[4/3] min-w-0 flex-[1.1_1_440px] overflow-hidden rounded-[32px] bg-sand shadow-[0_24px_48px_rgb(11_46_41/0.18)]">
            <Image
              src={pet.photo}
              alt={`${pet.name}, a ${pet.colour.toLowerCase()} ${kindLabel.toLowerCase()} waiting for adoption`}
              fill
              priority
              placeholder="blur"
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-cover"
            />
            <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3.5 py-2 text-sm font-semibold text-ink">
              {kindLabel}
            </span>
          </div>

          <div className="enter enter-delay flex min-w-0 flex-[1_1_380px] flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="inline-flex items-center gap-1.5 text-[15px] text-muted">
                <PinIcon className="h-4 w-4" />
                {pet.location}
              </span>
              <h1 className="m-0 font-display text-[clamp(48px,6vw,72px)] font-extrabold leading-none tracking-[-0.035em] text-ink">
                {pet.name}
              </h1>
              <p className="m-0 text-[19px] leading-relaxed text-muted">{pet.story}</p>
            </div>

            <dl className="m-0 grid grid-cols-2 gap-3">
              {facts.map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-line bg-white px-4 py-3">
                  <dt className="text-[13px] font-medium text-[#5a6764]">{fact.label}</dt>
                  <dd className="m-0 mt-0.5 font-semibold text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#adopt"
              className="rounded-full bg-forest px-7 py-4 text-center font-semibold text-white no-underline transition-colors hover:bg-forest-dark"
            >
              I want to adopt {pet.name}
            </a>
          </div>
        </div>
      </section>

      {/* Story and personality */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-14 px-6 py-20">
          <div className="reveal flex min-w-0 flex-[1.4_1_480px] flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.12em] text-amber">
              {pet.name}’s story
            </span>
            {pet.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="m-0 text-lg leading-[1.7] text-body">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="reveal flex min-w-0 flex-[1_1_320px] flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-lg font-bold text-ink">Personality</h2>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {pet.traits.map((trait) => (
                  <li key={trait} className="rounded-full bg-butter px-4 py-2 text-[15px] font-medium text-[#6b4a06]">
                    {trait}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="m-0 text-lg font-bold text-ink">Good with</h2>
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {goodWith.map((item) => (
                  <li key={item.label} className="flex items-center gap-3 text-[15px] text-ink">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full ${
                        item.ok ? "bg-mint text-leaf" : "bg-sand text-[#8a5700]"
                      }`}
                    >
                      {item.ok ? <CheckIcon className="h-4 w-4" /> : <CrossIcon className="h-4 w-4" />}
                    </span>
                    {item.label}
                    <span className="text-sm text-[#5a6764]">{item.ok ? "Yes" : "Not yet"}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="m-0 text-lg font-bold text-ink">Ideal home</h2>
              <p className="m-0 leading-relaxed text-body">{pet.idealHome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Adopt */}
      <section id="adopt" className="mx-auto max-w-[1200px] scroll-mt-24 px-6 py-20">
        <div className="flex flex-wrap items-start gap-10 rounded-[32px] bg-forest px-5 py-10 text-white sm:px-12 sm:py-14">
          <div className="reveal flex min-w-0 flex-[1_1_320px] flex-col gap-6">
            <h2 className="m-0 font-display text-[clamp(30px,3.5vw,42px)] font-extrabold leading-[1.1] tracking-[-0.03em]">
              Ready to give {pet.name} a home?
            </h2>
            <p className="m-0 text-lg leading-relaxed text-[#d5e8e3]">
              Send us a request and a volunteer will call you for a friendly chat, then
              arrange for you to meet {pronoun} at {pronoun === "him" ? "his" : "her"} foster
              home in {pet.location}. Adoption is free — we only ask for a loving, lifelong home.
            </p>
            <ol className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] text-[#d5e8e3]">
              {["Send the form", "We call you within 2 days", `Visit ${pet.name}`, "Welcome home!"].map(
                (step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-marigold font-display font-bold text-[#3a2a05]">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ),
              )}
            </ol>
            <div className="flex flex-col gap-1.5 rounded-2xl bg-white/10 px-5 py-4 text-[15px] text-[#d5e8e3]">
              <span>
                Prefer to talk? {pet.name} was posted by{" "}
                <strong className="text-white">{pet.contact.name}</strong> ({pet.contact.role.toLowerCase()}, {pet.contact.area}).
              </span>
              <a
                href={`tel:${pet.contact.phone}`}
                className="inline-flex items-center gap-2 self-start font-semibold text-marigold hover:text-white"
              >
                <PhoneIcon className="h-[18px] w-[18px]" />
                {formatPhone(pet.contact.phone)}
                {pet.contact.whatsapp && <span className="font-normal text-[#9cc4bb]">· also on WhatsApp</span>}
              </a>
              <span className="text-sm text-[#9cc4bb]">Best time: {pet.contact.hours}</span>
            </div>
          </div>
          <div className="min-w-0 flex-[1.6_1_480px]">
            <AdoptionForm action={submitAdoptionRequest.bind(null, pet.id)} petName={pet.name} />
          </div>
        </div>
      </section>

      {/* More pets */}
      {others.length > 0 && (
        <section className="mx-auto flex max-w-[1200px] flex-col gap-9 px-6 pb-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 font-display text-[clamp(30px,3.5vw,40px)] font-extrabold tracking-[-0.03em] text-ink">
              More friends waiting for a home
            </h2>
            <Link href="/#pets" className="font-semibold text-forest hover:text-forest-dark">
              See all pets →
            </Link>
          </div>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
            {others.map((other) => (
              <PetCard key={other.id} pet={other} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
