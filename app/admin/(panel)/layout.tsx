import { LogOut } from "lucide-react";
import { Suspense } from "react";
import { AdminNav, AdminNavView } from "@/components/admin/AdminNav";
import { Lockup } from "@/components/ui/Lockup";
import { logout } from "../_actions/auth";

const logoutForm = (
  <form action={logout}>
    <button
      type="submit"
      className="flex min-h-11 w-full items-center gap-3 rounded-sm px-3 text-body text-ink-2 hover:text-ink"
    >
      <LogOut aria-hidden className="size-5 text-ink-3" />
      Log out
    </button>
  </form>
);

export default function AdminPanelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <Suspense fallback={<AdminNavView pathname="" logo={<Lockup />} logoutSlot={logoutForm} />}>
        <AdminNav logo={<Lockup />} logoutSlot={logoutForm} />
      </Suspense>
      <main id="main" className="min-w-0 flex-1 px-4 py-8 md:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
    </div>
  );
}
