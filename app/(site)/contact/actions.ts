"use server";

import { createMessage } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";
import { contactInputSchema, fieldErrors } from "@/lib/validators";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Honeypot: real people never see or fill this field. Pretend success so bots move on.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success", message: "Thank you. Your message has been sent." };
  }

  const parsed = contactInputSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors: fieldErrors(parsed.error),
      values,
    };
  }

  if (!(await rateLimit("contact", 5, 60 * 60))) {
    return {
      status: "error",
      message:
        "You have sent several messages in a short time. Please try again in an hour or contact us on WhatsApp.",
      values,
    };
  }

  try {
    await createMessage(parsed.data);
  } catch (err) {
    console.error("Contact form save failed", err);
    return {
      status: "error",
      message: "Your message could not be sent. Please email us instead.",
      values,
    };
  }
  return { status: "success", message: "Thank you. Your message has been sent, and we will reply by email." };
}
