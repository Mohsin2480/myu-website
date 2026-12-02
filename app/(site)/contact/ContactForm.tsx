"use client";

import { useActionState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { FormStatus, Input, Textarea } from "@/components/ui/form";
import { submitContact, type ContactState } from "./actions";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
    // Errors: move focus to the first invalid field; otherwise to the status message.
    const firstInvalid = formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]");
    if (state.status === "error" && firstInvalid) firstInvalid.focus();
    else if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const e = state.errors ?? {};
  const v = state.values ?? {};

  return (
    <form ref={formRef} action={action} noValidate className="flex flex-col gap-5">
      <div ref={statusRef} tabIndex={-1} className="focus:outline-none">
        {state.status !== "idle" && state.message ? (
          <FormStatus tone={state.status === "success" ? "success" : "error"}>{state.message}</FormStatus>
        ) : null}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Name"
          name="name"
          autoComplete="name"
          required
          maxLength={80}
          defaultValue={v.name}
          error={e.name}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          maxLength={120}
          defaultValue={v.email}
          error={e.email}
        />
      </div>
      <Input
        label="Subject"
        name="subject"
        autoComplete="off"
        required
        maxLength={140}
        defaultValue={v.subject}
        error={e.subject}
      />
      <Textarea
        label="Message"
        name="message"
        required
        rows={6}
        maxLength={4000}
        defaultValue={v.message}
        error={e.message}
      />
      {/* Honeypot for bots, hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div>
        <Button type="submit" icon="arrow" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
