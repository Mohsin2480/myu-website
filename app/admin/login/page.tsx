import type { Metadata } from "next";
import heroHome from "@/public/brand/hero-home.webp";
import { Lockup } from "@/components/ui/Lockup";
import { Sticker } from "@/components/ui/Sticker";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main id="main" className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="flex flex-col justify-center gap-10 px-[var(--gutter)] py-14">
        <div className="mx-auto flex w-full max-w-sm flex-col gap-10">
          <Lockup />
          <div className="flex flex-col gap-3">
            <h1 className="text-heading">Admin log in</h1>
            <p className="text-body text-ink-2">
              Enter the admin password to manage events, team, gallery and messages.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
      <div aria-hidden className="relative hidden overflow-hidden on-navy lg:grid lg:place-items-center">
        <span className="absolute top-0 bottom-0 left-24 w-1.5 rounded-full bg-mint" />
        <span className="absolute top-1/2 left-[5.25rem] size-10 -translate-y-1/2 rounded-full bg-navy ring-[6px] ring-mint" />
        <Sticker src={heroHome} alt="" tilt={-6} sizes="40vw" className="w-[26rem] max-w-[70%]" />
      </div>
    </main>
  );
}
