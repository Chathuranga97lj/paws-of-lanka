// Shared types and validation for adoption requests. Imported by both the
// server action and the client form, so keep it free of server-only code.

export const HOME_TYPES = [
  "House with a garden",
  "House without a garden",
  "Apartment",
  "Other",
] as const;

export type AdoptionField =
  | "name"
  | "phone"
  | "email"
  | "town"
  | "homeType"
  | "otherPets"
  | "children"
  | "message"
  | "agree";

export type AdoptionRequest = {
  petId: string;
  petName: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  homeType: string;
  otherPets: string;
  children: string;
  message: string;
};

export type AdoptionFormState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Partial<Record<AdoptionField, string>>;
  /** Submitted values, so the form can be refilled after an error. */
  values?: Partial<Record<AdoptionField, string>>;
};

export const initialAdoptionState: AdoptionFormState = { status: "idle" };

const LIMITS: Record<Exclude<AdoptionField, "agree">, number> = {
  name: 80,
  phone: 20,
  email: 120,
  town: 60,
  homeType: 40,
  otherPets: 200,
  children: 10,
  message: 1000,
};

function text(formData: FormData, field: AdoptionField) {
  const value = formData.get(field);
  return typeof value === "string" ? value.trim() : "";
}

export function readAdoptionForm(formData: FormData) {
  return {
    name: text(formData, "name"),
    phone: text(formData, "phone"),
    email: text(formData, "email"),
    town: text(formData, "town"),
    homeType: text(formData, "homeType"),
    otherPets: text(formData, "otherPets"),
    children: text(formData, "children"),
    message: text(formData, "message"),
    agree: formData.get("agree") === "on" ? "on" : "",
  };
}

export function validateAdoptionForm(values: ReturnType<typeof readAdoptionForm>) {
  const errors: Partial<Record<AdoptionField, string>> = {};

  if (!values.name) errors.name = "Please tell us your name.";

  const digits = values.phone.replace(/\D/g, "");
  if (!values.phone) errors.phone = "We need a phone number to call you.";
  else if (!/^[+\d\s()-]+$/.test(values.phone) || digits.length < 9 || digits.length > 15)
    errors.phone = "Please enter a valid phone number, e.g. 077 123 4567.";

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "That email address doesn’t look right.";

  if (!values.town) errors.town = "Which town or city do you live in?";

  if (!HOME_TYPES.includes(values.homeType as (typeof HOME_TYPES)[number]))
    errors.homeType = "Please choose your type of home.";

  if (values.children !== "Yes" && values.children !== "No")
    errors.children = "Please let us know if there are children at home.";

  if (!values.agree) errors.agree = "Please confirm so we can arrange a visit.";

  for (const [field, max] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
    if (values[field].length > max && !errors[field])
      errors[field] = `Please keep this under ${max} characters.`;
  }

  return errors;
}
