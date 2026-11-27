"use client";

import { useActionState, useEffect, useRef } from "react";

import {
  HOME_TYPES,
  initialAdoptionState,
  type AdoptionField,
  type AdoptionFormState,
} from "@/lib/adoption";
import { CheckIcon } from "./icons";

type Props = {
  /** The submitAdoptionRequest server action, already bound to this pet's id. */
  action: (prev: AdoptionFormState, formData: FormData) => Promise<AdoptionFormState>;
  petName: string;
};

const inputClass =
  "w-full rounded-xl border-[1.5px] border-[#d9cfbd] bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-[#8a958f] focus:border-forest focus:ring-2 focus:ring-forest/20 aria-[invalid=true]:border-[#b3261e]";

export function AdoptionForm({ action, petName }: Props) {
  const [state, formAction, pending] = useActionState(action, initialAdoptionState);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Move focus to the result (thank-you) or to the first invalid field.
  useEffect(() => {
    if (state.status === "success") {
      statusRef.current?.focus();
    } else if (state.status === "error" && state.errors) {
      const first = Object.keys(state.errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-4 rounded-[28px] bg-white p-8 text-ink outline-none sm:p-10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-leaf">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="m-0 font-display text-3xl font-extrabold tracking-[-0.02em]">
          Thank you! We’ve got your request.
        </h3>
        <p className="m-0 text-lg leading-relaxed text-body">
          A volunteer will call you within two days to talk about {petName} and arrange a
          visit. In the meantime, feel free to message us with any questions.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const err = state.errors ?? {};
  const errorProps = (field: AdoptionField) =>
    err[field]
      ? { "aria-invalid": true as const, "aria-describedby": `${field}-error` }
      : {};
  const errorText = (field: AdoptionField) =>
    err[field] ? (
      <p id={`${field}-error`} className="m-0 text-sm font-medium text-[#b3261e]">
        {err[field]}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      className="flex flex-col gap-5 rounded-[28px] bg-white p-6 text-ink sm:p-10"
    >
      <div className="flex flex-col gap-1">
        <h3 className="m-0 font-display text-2xl font-extrabold tracking-[-0.02em]">
          Adoption request for {petName}
        </h3>
        <p className="m-0 text-[15px] text-body">
          Takes 2 minutes. Fields marked * are required.
        </p>
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="m-0 rounded-xl bg-[#fde8e6] px-4 py-3 text-[15px] font-medium text-[#8c1d18]">
          {state.message}
        </p>
      )}

      {/* Honeypot for bots — hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-[15px] font-semibold">Your name *</label>
          <input id="name" name="name" autoComplete="name" required defaultValue={v.name} className={inputClass} {...errorProps("name")} />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-[15px] font-semibold">Phone / WhatsApp *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="077 123 4567" required defaultValue={v.phone} className={inputClass} {...errorProps("phone")} />
          {errorText("phone")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[15px] font-semibold">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} className={inputClass} {...errorProps("email")} />
          {errorText("email")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="town" className="text-[15px] font-semibold">Town / city *</label>
          <input id="town" name="town" autoComplete="address-level2" placeholder="e.g. Kandy" required defaultValue={v.town} className={inputClass} {...errorProps("town")} />
          {errorText("town")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="homeType" className="text-[15px] font-semibold">Type of home *</label>
          <select id="homeType" name="homeType" required defaultValue={v.homeType ?? ""} className={inputClass} {...errorProps("homeType")}>
            <option value="" disabled>Choose one</option>
            {HOME_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errorText("homeType")}
        </div>
        <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0" {...(err.children ? { "aria-describedby": "children-error" } : {})}>
          <legend className="mb-1.5 p-0 text-[15px] font-semibold">Children at home? *</legend>
          <div className="flex gap-3">
            {["Yes", "No"].map((option) => (
              <label key={option} className="flex min-h-12 flex-1 cursor-pointer items-center gap-2.5 rounded-xl border-[1.5px] border-[#d9cfbd] bg-white px-4 has-[:checked]:border-forest has-[:checked]:bg-mint">
                <input type="radio" name="children" value={option} defaultChecked={v.children === option} className="h-4 w-4 accent-forest" />
                {option}
              </label>
            ))}
          </div>
          {errorText("children")}
        </fieldset>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="otherPets" className="text-[15px] font-semibold">Other pets at home</label>
        <input id="otherPets" name="otherPets" placeholder="e.g. one adult dog, two cats" defaultValue={v.otherPets} className={inputClass} {...errorProps("otherPets")} />
        {errorText("otherPets")}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-[15px] font-semibold">Why would you like to adopt {petName}?</label>
        <textarea id="message" name="message" rows={4} defaultValue={v.message} className={`${inputClass} resize-y`} {...errorProps("message")} />
        {errorText("message")}
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-snug text-body">
          <input type="checkbox" name="agree" defaultChecked={v.agree === "on"} className="mt-0.5 h-5 w-5 shrink-0 accent-forest" {...errorProps("agree")} />
          I’m happy for a volunteer to call me and arrange a home visit before adoption. *
        </label>
        {errorText("agree")}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-1 cursor-pointer rounded-full bg-forest px-7 py-4 text-base font-semibold text-white transition-colors hover:bg-forest-dark disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : `Send my request for ${petName}`}
      </button>
    </form>
  );
}
