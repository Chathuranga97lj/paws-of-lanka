"use server";

import {
  readAdoptionForm,
  validateAdoptionForm,
  type AdoptionFormState,
} from "@/lib/adoption";
import { deliverAdoptionRequest } from "@/lib/deliver-adoption-request";
import { getPet } from "@/data/pets";

export async function submitAdoptionRequest(
  petId: string,
  _prev: AdoptionFormState,
  formData: FormData,
): Promise<AdoptionFormState> {
  const pet = getPet(petId);
  if (!pet) {
    return { status: "error", message: "We couldn’t find that pet. Please go back and try again." };
  }

  // Honeypot: real people never see or fill this field, bots usually do.
  if (formData.get("website")) {
    return { status: "success" };
  }

  const values = readAdoptionForm(formData);
  const errors = validateAdoptionForm(values);
  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors,
      values,
    };
  }

  try {
    await deliverAdoptionRequest({
      petId: pet.id,
      petName: pet.name,
      name: values.name,
      phone: values.phone,
      email: values.email,
      town: values.town,
      homeType: values.homeType,
      otherPets: values.otherPets,
      children: values.children,
      message: values.message,
    });
  } catch (error) {
    console.error("Failed to deliver adoption request", error);
    return {
      status: "error",
      message: "Sorry, we couldn’t send your request just now. Please try again, or call us directly.",
      values,
    };
  }

  return { status: "success" };
}
