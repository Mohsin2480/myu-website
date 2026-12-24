"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveTeamMemberAction } from "@/app/admin/_actions/team";
import type { UploadMode } from "@/lib/blob";
import { slugify, teamProfilePath } from "@/lib/format";
import type { TeamInput, TeamMember } from "@/lib/validators";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox, FormStatus, Input, Select, Textarea } from "@/components/ui/form";
import { ImageUploader } from "./ImageUploader";
import { Thumb } from "./Thumb";
import { useAction } from "./useAction";

export function TeamForm({
  member,
  groups,
  uploadMode,
  nextOrder,
  siteUrl,
}: {
  member?: TeamMember;
  groups: Array<{ id: string; name: string }>;
  uploadMode: UploadMode;
  nextOrder: number;
  /** Absolute site URL, so admins can copy the full profile link for QR codes. */
  siteUrl: string;
}) {
  const router = useRouter();
  const [f, setF] = useState<TeamInput>(() => ({
    name: member?.name ?? "",
    role: member?.role ?? "",
    group: member?.group ?? groups[0]?.id ?? "",
    slug: member?.slug ?? "",
    photoUrl: member?.photoUrl ?? "",
    photoBlur: member?.photoBlur ?? "",
    bio: member?.bio ?? "",
    linkedin: member?.linkedin ?? "",
    github: member?.github ?? "",
    instagram: member?.instagram ?? "",
    email: member?.email ?? "",
    order: member?.order ?? nextOrder,
    isVisible: member?.isVisible ?? true,
    isSample: false,
  }));
  // New members follow their name until the link is edited; saved links never change on their own.
  const [slugTouched, setSlugTouched] = useState(Boolean(member));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploading, setUploading] = useState(false);
  const { pending, run } = useAction();
  const set = <K extends keyof TeamInput>(k: K, v: TeamInput[K]) => setF((p) => ({ ...p, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await run(() => saveTeamMemberAction(member?.id ?? null, { ...f, slug: slugify(f.slug) }), {
      onSuccess: () => router.push("/admin/team"),
    });
    setErrors(!res.ok && res.errors ? res.errors : {});
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      {Object.keys(errors).length ? (
        <FormStatus tone="error">Please fix the highlighted fields.</FormStatus>
      ) : null}
      {member?.isSample ? (
        <FormStatus tone="success">This is a sample card. Saving it turns it into a real profile.</FormStatus>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Card className="flex flex-col gap-5 p-5 md:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="Name"
              value={f.name}
              maxLength={80}
              error={errors.name}
              onChange={(e) => {
                const name = e.target.value;
                setF((p) => ({ ...p, name, slug: slugTouched ? p.slug : slugify(name) }));
              }}
            />
            <Input
              label="Role / position"
              placeholder="e.g. Chapter Lead"
              value={f.role}
              maxLength={80}
              error={errors.role}
              onChange={(e) => set("role", e.target.value)}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              label="Group"
              value={f.group}
              error={errors.group}
              onChange={(e) => set("group", e.target.value)}
            >
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </Select>
            <Input
              label="Order in group"
              type="number"
              min={0}
              hint="Lower numbers show first."
              value={f.order}
              error={errors.order}
              onChange={(e) => set("order", Number(e.target.value))}
            />
          </div>
          <Input
            label="Profile link"
            value={f.slug}
            maxLength={80}
            error={errors.slug}
            hint={
              <>
                <span className="t-data break-all text-text-2">
                  {siteUrl}
                  {teamProfilePath(groups.find((g) => g.id === f.group)?.name ?? "", f.slug || "your-name")}
                </span>
                <br />
                Use this link for QR codes. Changing it later breaks codes that are already printed.
              </>
            }
            onChange={(e) => {
              setSlugTouched(true);
              // Keep a trailing dash while typing ("muhammad-"); tidy it up on blur.
              set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-"));
            }}
            onBlur={() => set("slug", slugify(f.slug))}
          />
          <Textarea
            label="Short bio"
            optional
            rows={3}
            maxLength={400}
            value={f.bio}
            error={errors.bio}
            onChange={(e) => set("bio", e.target.value)}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="LinkedIn"
              optional
              type="url"
              placeholder="https://www.linkedin.com/in/…"
              value={f.linkedin}
              error={errors.linkedin}
              onChange={(e) => set("linkedin", e.target.value)}
            />
            <Input
              label="GitHub"
              optional
              type="url"
              placeholder="https://github.com/…"
              value={f.github}
              error={errors.github}
              onChange={(e) => set("github", e.target.value)}
            />
            <Input
              label="Instagram"
              optional
              type="url"
              placeholder="https://www.instagram.com/…"
              value={f.instagram}
              error={errors.instagram}
              onChange={(e) => set("instagram", e.target.value)}
            />
            <Input
              label="Email"
              optional
              type="email"
              value={f.email}
              error={errors.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>
          <Checkbox
            label="Show on the Team page"
            checked={f.isVisible}
            onChange={(e) => set("isVisible", e.target.checked)}
          />
        </Card>
        <Card className="flex flex-col gap-4 p-5 md:p-6">
          <h2 className="t-label text-text-3">Photo</h2>
          {f.photoUrl ? (
            <Thumb
              src={f.photoUrl}
              alt={`Photo of ${f.name}`}
              removeLabel="Remove photo"
              onRemove={() => setF((p) => ({ ...p, photoUrl: "", photoBlur: "" }))}
            />
          ) : null}
          <ImageUploader
            mode={uploadMode}
            folder="team"
            label={f.photoUrl ? "Replace photo" : "Upload photo"}
            hint="Square photos look best."
            onBusyChange={setUploading}
            onUploaded={([img]) =>
              img && setF((p) => ({ ...p, photoUrl: img.url, photoBlur: img.blurDataUrl }))
            }
          />
        </Card>
      </div>
      <div className="flex flex-wrap justify-end gap-3">
        <ButtonLink href="/admin/team" variant="ghost">
          Cancel
        </ButtonLink>
        <Button type="submit" disabled={pending || uploading}>
          {pending ? "Saving…" : member ? "Save changes" : "Add member"}
        </Button>
      </div>
    </form>
  );
}
