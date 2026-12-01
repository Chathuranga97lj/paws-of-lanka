"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { formatPhone, type Pet } from "@/data/pets";
import { CrossIcon, PhoneIcon, PinIcon } from "./icons";

type Props = {
  pet: Pick<Pet, "id" | "name" | "kind" | "location" | "photo" | "contact">;
  className?: string;
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z" />
    </svg>
  );
}

export function MeetPetButton({ pet, className }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { contact } = pet;
  const kindLabel = pet.kind === "dog" ? "Puppy" : "Kitten";
  const titleId = `meet-${pet.id}-title`;
  const digits = contact.phone.replace(/\D/g, "");
  const whatsappText = encodeURIComponent(
    `Hi ${contact.name}, I saw ${pet.name} on Paws of Lanka and would love to know more about adopting ${pet.name}.`,
  );

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className={className}
      >
        Meet {pet.name}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // Clicking the dimmed backdrop (outside the panel) closes the popup.
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
        className="pet-dialog m-auto w-[min(440px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-[28px] border-0 bg-white p-0 text-ink shadow-[0_32px_64px_rgb(11_46_41/0.3)] backdrop:bg-ink/55 backdrop:backdrop-blur-[2px]"
      >
        <div className="flex flex-col gap-5 p-6 sm:p-7">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-2xl bg-sand">
              <Image src={pet.photo} alt="" fill sizes="72px" className="object-cover" />
            </div>
            <div className="flex min-w-0 flex-grow flex-col gap-1 pt-1">
              <h2 id={titleId} className="m-0 font-display text-[26px] font-extrabold leading-tight tracking-[-0.02em]">
                Meet {pet.name}
              </h2>
              <span className="text-sm text-[#5a6764]">
                {kindLabel} · {pet.location}
              </span>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close"
                className="-mr-2 -mt-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[#5a6764] transition-colors hover:bg-sand hover:text-ink"
              >
                <CrossIcon className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Contact person */}
          <div className="flex flex-col gap-4 rounded-2xl bg-cream p-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest font-display text-lg font-bold text-marigold"
              >
                {contact.name.charAt(0)}
              </span>
              <div className="flex flex-col">
                <span className="text-[13px] font-medium text-[#5a6764]">Posted by</span>
                <span className="font-semibold">
                  {contact.name}{" "}
                  <span className="ml-1 rounded-full bg-mint px-2 py-0.5 text-xs font-semibold text-[#0b4a41]">
                    {contact.role}
                  </span>
                </span>
              </div>
            </div>

            <dl className="m-0 grid gap-3 text-[15px]">
              <div className="flex items-start gap-3">
                <dt className="flex items-center gap-1.5 text-[#5a6764]">
                  <PhoneIcon className="h-4 w-4" />
                  <span className="sr-only">Phone</span>
                </dt>
                <dd className="m-0 font-semibold tracking-wide">{formatPhone(contact.phone)}</dd>
              </div>
              <div className="flex items-start gap-3">
                <dt className="flex items-center text-[#5a6764]">
                  <PinIcon className="h-4 w-4" />
                  <span className="sr-only">Area</span>
                </dt>
                <dd className="m-0">{contact.area}</dd>
              </div>
              <div className="flex items-start gap-3">
                <dt className="text-[#5a6764]">
                  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  <span className="sr-only">Best time to call</span>
                </dt>
                <dd className="m-0">{contact.hours}</dd>
              </div>
            </dl>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={`tel:${contact.phone}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 font-semibold text-white no-underline transition-colors hover:bg-forest-dark"
            >
              <PhoneIcon className="h-[18px] w-[18px]" />
              Call {contact.name}
            </a>
            {contact.whatsapp && (
              <a
                href={`https://wa.me/${digits}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#1f8f4e] bg-white px-5 py-3.5 font-semibold text-[#156b3a] no-underline transition-colors hover:bg-[#eaf7ef]"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                WhatsApp
              </a>
            )}
          </div>

          <p className="m-0 rounded-xl bg-butter px-4 py-3 text-[13px] leading-snug text-[#6b4a06]">
            Adoption on Paws of Lanka is always free. Never pay anyone to adopt a pet — please
            mention Paws of Lanka when you call.
          </p>

          <Link
            href={`/pets/${pet.id}`}
            className="self-center text-[15px] font-semibold text-forest hover:text-forest-dark"
          >
            See {pet.name}’s full profile →
          </Link>
        </div>
      </dialog>
    </>
  );
}
