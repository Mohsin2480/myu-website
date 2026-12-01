"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { FormStatus, Input } from "@/components/ui/form";
import { login, type LoginState } from "../_actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action} className="flex flex-col gap-5">
      {state.error ? <FormStatus tone="error">{state.error}</FormStatus> : null}
      <Input
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        autoFocus
      />
      <Button type="submit" icon="arrow" disabled={pending} className="w-full">
        {pending ? "Checking…" : "Log in"}
      </Button>
    </form>
  );
}
