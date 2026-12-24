"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ZodType } from "zod";
import { HONEYPOT_FIELD, toFieldErrors } from "@/lib/applications";

type FocusTarget = "invalid" | "status" | "success" | "first";

/**
 * State for the sponsor and speaker forms: values, inline errors (shown after the first
 * submit, then updated as people type), sending state, the server's answer and focus
 * management for keyboard and screen-reader users.
 */
export function useApplicationForm<V extends Record<string, string>>({
  schema,
  endpoint,
  initialValues,
  contactEmail,
}: {
  schema: ZodType;
  endpoint: string;
  initialValues: V;
  contactEmail: string;
}) {
  const [values, setValues] = useState<V>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [focus, setFocus] = useState<{ target: FocusTarget; n: number } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  // Runs after React has rendered the errors or the success message.
  useEffect(() => {
    if (!focus) return;
    if (focus.target === "invalid")
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]')?.focus();
    if (focus.target === "status") statusRef.current?.focus();
    if (focus.target === "success") successRef.current?.focus();
    if (focus.target === "first")
      formRef.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
  }, [focus]);

  const requestFocus = (target: FocusTarget) => setFocus((f) => ({ target, n: (f?.n ?? 0) + 1 }));

  const validate = (v: V) => {
    const result = schema.safeParse(v);
    return result.success ? {} : toFieldErrors(result.error);
  };

  const setField = (name: keyof V & string, value: string) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending) return;
    setAttempted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setError("Please correct the highlighted fields.");
      requestFocus("invalid");
      return;
    }

    setPending(true);
    setError(null);
    const trap = formRef.current?.elements.namedItem(HONEYPOT_FIELD);
    const honeypot = trap instanceof HTMLInputElement ? trap.value : "";
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        message?: string;
        errors?: Record<string, string>;
      } | null;
      if (res.ok && data?.ok) {
        setSent(true);
        setValues(initialValues);
        setErrors({});
        setAttempted(false);
        requestFocus("success");
        return;
      }
      setError(
        data?.message ??
          `Your application could not be sent. Please try again, or email us at ${contactEmail}.`,
      );
      if (data?.errors && Object.keys(data.errors).length > 0) {
        setErrors(data.errors);
        requestFocus("invalid");
      } else {
        requestFocus("status");
      }
    } catch {
      setError(
        `Your application could not be sent. Please check your connection and try again, or email us at ${contactEmail}.`,
      );
      requestFocus("status");
    } finally {
      setPending(false);
    }
  };

  // Back to an empty form, with focus on its first field (the button that was focused is gone).
  const startOver = () => {
    setSent(false);
    setError(null);
    requestFocus("first");
  };

  return {
    values,
    errors,
    error,
    pending,
    sent,
    setField,
    onSubmit,
    startOver,
    formRef,
    statusRef,
    successRef,
  };
}
