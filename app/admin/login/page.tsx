import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { CornerCluster } from "@/components/ui/Cells";
import { Lockup } from "@/components/ui/Lockup";
import { Eyebrow, Hl } from "@/components/ui/SectionHeading";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <main id="main" className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-4 py-12">
      <div aria-hidden className="absolute inset-0 -z-10 texture [--tx:50%] [--ty:40%]" />
      <div
        aria-hidden
        className="absolute top-1/3 left-1/2 -z-10 size-[40rem] max-w-none -translate-x-1/2 -translate-y-1/2 glow-bg"
      />
      <CornerCluster className="-z-10" />
      <div className="flex w-full max-w-md flex-col gap-8">
        <Lockup size="lg" />
        <Card className="flex flex-col gap-6 p-6 md:p-8">
          <div className="flex flex-col gap-3">
            <Eyebrow>Admin</Eyebrow>
            <h1 className="text-heading">
              Welcome <Hl>back.</Hl>
            </h1>
            <p className="text-body text-text-2">Enter the admin password to manage the website.</p>
          </div>
          <LoginForm />
        </Card>
      </div>
    </main>
  );
}
