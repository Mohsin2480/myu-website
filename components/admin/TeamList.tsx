"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil } from "lucide-react";
import mark from "@/public/brand/mark.png";
import {
  deleteTeamMemberAction,
  moveTeamMemberAction,
  setTeamVisibleAction,
} from "@/app/admin/_actions/team";
import type { TeamMember } from "@/lib/validators";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmButton } from "./ConfirmButton";
import { useAction } from "./useAction";

const iconBtn =
  "grid size-10 place-items-center rounded-tag border-[1.5px] border-line-cell text-text-1 hover:bg-surface-2 disabled:opacity-40";

export function TeamList({ groups }: { groups: Array<{ id: string; name: string; members: TeamMember[] }> }) {
  const { pending, run } = useAction();

  return (
    <div className="flex flex-col gap-10">
      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`g-${g.id}`}>
          <h2 id={`g-${g.id}`} className="mb-4 border-b-[1.5px] border-line-divider pb-2 t-label text-text-2">
            {g.name} <span className="t-data text-text-3">{g.members.length}</span>
          </h2>
          {g.members.length === 0 ? (
            <p className="text-body text-text-3">Nobody in this group yet.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {g.members.map((m, i) => (
                <li key={m.id}>
                  <Card className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="relative size-14 flex-none overflow-hidden rounded-plate border-[1.5px] border-line-cell bg-bg-deep">
                        {m.photoUrl ? (
                          <Image src={m.photoUrl} alt="" fill sizes="56px" className="object-cover" />
                        ) : (
                          <Image src={mark} alt="" className="m-3 size-8 opacity-60" sizes="32px" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Link
                            href={`/admin/team/${m.id}`}
                            className="truncate text-body font-bold hover:underline"
                          >
                            {m.name}
                          </Link>
                          {m.isSample ? <Badge variant="tag">Sample</Badge> : null}
                          {!m.isVisible ? <Badge>Hidden</Badge> : null}
                        </div>
                        <p className="truncate text-label text-text-2">{m.role}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        className={iconBtn}
                        disabled={pending || i === 0}
                        onClick={() => run(() => moveTeamMemberAction(m.id, -1), { quiet: true })}
                      >
                        <ArrowUp aria-hidden className="size-4" />
                        <span className="sr-only">Move {m.name} up</span>
                      </button>
                      <button
                        type="button"
                        className={iconBtn}
                        disabled={pending || i === g.members.length - 1}
                        onClick={() => run(() => moveTeamMemberAction(m.id, 1), { quiet: true })}
                      >
                        <ArrowDown aria-hidden className="size-4" />
                        <span className="sr-only">Move {m.name} down</span>
                      </button>
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={pending}
                        iconLeft={m.isVisible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        onClick={() => run(() => setTeamVisibleAction(m.id, !m.isVisible))}
                      >
                        {m.isVisible ? "Hide" : "Show"}
                      </Button>
                      <Link href={`/admin/team/${m.id}`} className={buttonClasses("secondary", "sm")}>
                        <Pencil aria-hidden className="size-4" /> Edit
                        <span className="sr-only"> {m.name}</span>
                      </Link>
                      <ConfirmButton
                        title="Delete this team member?"
                        body={
                          <>
                            <strong className="text-text-1">{m.name}</strong> will be removed from the Team
                            page.
                          </>
                        }
                        pending={pending}
                        onConfirm={() => run(() => deleteTeamMemberAction(m.id))}
                      />
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
