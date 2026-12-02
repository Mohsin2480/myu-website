"use client";

import { Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

/** Destructive action behind a confirmation dialog. */
export function ConfirmButton({
  title,
  body,
  confirmLabel = "Delete",
  onConfirm,
  pending,
  children,
  size = "sm",
}: {
  title: string;
  body: ReactNode;
  confirmLabel?: string;
  onConfirm: () => Promise<unknown> | void;
  pending?: boolean;
  children?: ReactNode;
  size?: "sm" | "md";
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="secondary"
        size={size}
        onClick={() => setOpen(true)}
        iconLeft={<Trash2 className="size-4" />}
        disabled={pending}
      >
        {children ?? "Delete"}
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title={title}>
        <div className="flex flex-col gap-6">
          <div className="text-body text-text-2">{body}</div>
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={pending}
              onClick={async () => {
                await onConfirm();
                setOpen(false);
              }}
            >
              {pending ? "Working…" : confirmLabel}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
