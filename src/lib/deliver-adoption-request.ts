import "server-only";

import type { AdoptionRequest } from "./adoption";

/**
 * Sends a new adoption request to the rescue team.
 *
 * Email is sent through Resend (https://resend.com) when these environment
 * variables are set (see .env.example):
 *   RESEND_API_KEY       – API key from Resend
 *   ADOPTION_EMAIL_TO    – where requests should go, e.g. adopt@yourdomain.lk
 *   ADOPTION_EMAIL_FROM  – a sender on a domain verified in Resend
 *
 * Without them, requests are only printed to the server console in
 * development, and refused in production so nothing is silently lost.
 * Swap this function out to save to a database or a Google Sheet instead.
 */
export async function deliverAdoptionRequest(request: AdoptionRequest): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADOPTION_EMAIL_TO;
  const from = process.env.ADOPTION_EMAIL_FROM;

  const body = [
    `New adoption request for ${request.petName} (/pets/${request.petId})`,
    "",
    `Name:          ${request.name}`,
    `Phone:         ${request.phone}`,
    `Email:         ${request.email || "—"}`,
    `Town:          ${request.town}`,
    `Home:          ${request.homeType}`,
    `Children:      ${request.children}`,
    `Other pets:    ${request.otherPets || "—"}`,
    "",
    "Message:",
    request.message || "—",
  ].join("\n");

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Adoption request delivery is not configured (RESEND_API_KEY, ADOPTION_EMAIL_TO, ADOPTION_EMAIL_FROM).");
    }
    console.info(`\n[adoption request — dev only, not emailed]\n${body}\n`);
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Adoption request: ${request.petName} — from ${request.name}`,
      text: body,
      ...(request.email ? { reply_to: request.email } : {}),
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  }
}
