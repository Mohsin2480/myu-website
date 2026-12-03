"use client";

import {
  AUDIENCE_LEVELS,
  HONEYPOT_FIELD,
  SESSION_MODES,
  TALK_FORMATS,
  audienceLevelLabels,
  optionsOf,
  sessionModeLabels,
  speakerApplicationSchema,
  talkFormatLabels,
  type SpeakerFormValues,
} from "@/lib/applications";
import { Button } from "@/components/ui/Button";
import { FormSent } from "@/components/ui/FormSent";
import { FormStatus, Honeypot, Input, RadioGroup, Textarea } from "@/components/ui/form";
import { useApplicationForm } from "@/components/ui/useApplicationForm";

const initialValues: SpeakerFormValues = {
  fullName: "",
  email: "",
  roleOrganization: "",
  profileUrl: "",
  talkTitle: "",
  talkDescription: "",
  format: "",
  audienceLevel: "",
  mode: "",
  experience: "",
};

const formatOptions = optionsOf(TALK_FORMATS, talkFormatLabels);
const levelOptions = optionsOf(AUDIENCE_LEVELS, audienceLevelLabels);
const modeOptions = optionsOf(SESSION_MODES, sessionModeLabels);

export function SpeakerForm({ contactEmail }: { contactEmail: string }) {
  const {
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
  } = useApplicationForm({
    schema: speakerApplicationSchema,
    endpoint: "/api/speak",
    initialValues,
    contactEmail,
  });

  if (sent) {
    return (
      <FormSent
        ref={successRef}
        title="Application sent"
        againLabel="Send another application"
        onAgain={startOver}
      >
        Thank you for offering to speak at our events. Your application has been sent, and the chapter team
        will reply by email.
      </FormSent>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-busy={pending} className="flex flex-col gap-5">
      <div ref={statusRef} tabIndex={-1} className="focus:outline-none">
        {error ? <FormStatus tone="error">{error}</FormStatus> : null}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Full name"
          name="fullName"
          autoComplete="name"
          required
          maxLength={80}
          value={values.fullName}
          onChange={(e) => setField("fullName", e.target.value)}
          error={errors.fullName}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          maxLength={120}
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          error={errors.email}
        />
      </div>
      <Input
        label="Role and organization"
        name="roleOrganization"
        autoComplete="organization-title"
        required
        maxLength={160}
        placeholder="Cloud Architect, Example Ltd"
        value={values.roleOrganization}
        onChange={(e) => setField("roleOrganization", e.target.value)}
        error={errors.roleOrganization}
      />
      <Input
        label="LinkedIn or portfolio URL"
        name="profileUrl"
        type="url"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        required
        maxLength={300}
        placeholder="linkedin.com/in/your-name"
        value={values.profileUrl}
        onChange={(e) => setField("profileUrl", e.target.value)}
        error={errors.profileUrl}
      />
      <Input
        label="Talk title"
        name="talkTitle"
        required
        maxLength={140}
        value={values.talkTitle}
        onChange={(e) => setField("talkTitle", e.target.value)}
        error={errors.talkTitle}
      />
      <Textarea
        label="Talk description"
        name="talkDescription"
        required
        rows={6}
        maxLength={4000}
        hint="What will attendees learn? Mention any prerequisites."
        value={values.talkDescription}
        onChange={(e) => setField("talkDescription", e.target.value)}
        error={errors.talkDescription}
      />
      <RadioGroup
        label="Format"
        name="format"
        options={formatOptions}
        value={values.format}
        onChange={(v) => setField("format", v)}
        error={errors.format}
      />
      <RadioGroup
        label="Target audience level"
        name="audienceLevel"
        options={levelOptions}
        value={values.audienceLevel}
        onChange={(v) => setField("audienceLevel", v)}
        error={errors.audienceLevel}
      />
      <RadioGroup
        label="Preferred mode"
        name="mode"
        options={modeOptions}
        value={values.mode}
        onChange={(v) => setField("mode", v)}
        error={errors.mode}
      />
      <Textarea
        label="Past speaking experience"
        name="experience"
        optional
        rows={3}
        maxLength={2000}
        hint="Events, conferences or recordings, if any."
        value={values.experience}
        onChange={(e) => setField("experience", e.target.value)}
        error={errors.experience}
      />
      <Honeypot name={HONEYPOT_FIELD} />
      <div>
        <Button type="submit" icon="arrow" disabled={pending}>
          {pending ? "Sending…" : "Send application"}
        </Button>
      </div>
    </form>
  );
}
