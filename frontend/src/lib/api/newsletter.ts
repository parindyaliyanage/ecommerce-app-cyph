import type { Subscription } from "@/types/newsletter";
import { apiFetch } from "./client";

export function subscribeToNewsletter(email: string) {
  return apiFetch<Subscription>("/newsletter/subscriptions", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}
