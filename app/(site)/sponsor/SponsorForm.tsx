"use client";

import {
  HONEYPOT_FIELD,
  SPONSORSHIP_TYPES,
  sponsorApplicationSchema,
  sponsorshipTypeLabels,
  type SponsorFormValues,
} from "@/lib/applications";
import { Button } from "@/components/ui/Button";
import { FormSent } from "@/components/ui/FormSent";
import { FormStatus, Honeypot, Input, Select, Textarea } from "@/components/ui/form";
import { useApplicationForm } from "@/components/ui/useApplicationForm";

const initialValues: SponsorFormValues = {
  companyName: "",
  contactPerson: "",
  workEmail: "",
  phone: "",
  website: "",
  sponsorshipType: "",
  message: "",
};

export function SponsorForm({ contactEmail }: { contactEmail: string }) {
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
    schema: sponsorApplicationSchema,
    endpoint: "/api/sponsor",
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
        Thank you for your interest in sponsoring the chapter. Your application has been sent, and the chapter
        team will reply by email.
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
          label="Company name"
          name="companyName"
          autoComplete="organization"
          required
          maxLength={120}
          value={values.companyName}
          onChange={(e) => setField("companyName", e.target.value)}
          error={errors.companyName}
        />
        <Input
          label="Contact person"
          name="contactPerson"
          autoComplete="name"
          required
          maxLength={80}
          value={values.contactPerson}
          onChange={(e) => setField("contactPerson", e.target.value)}
          error={errors.contactPerson}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Work email"
          name="workEmail"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          maxLength={120}
          value={values.workEmail}
          onChange={(e) => setField("workEmail", e.target.value)}
          error={errors.workEmail}
        />
        <Input
          label="Phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          optional
          maxLength={30}
          value={values.phone}
          onChange={(e) => setField("phone", e.target.value)}
          error={errors.phone}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Company website"
          name="website"
          type="url"
          inputMode="url"
          autoComplete="url"
          spellCheck={false}
          required
          maxLength={300}
          placeholder="example.com"
          value={values.website}
          onChange={(e) => setField("website", e.target.value)}
          error={errors.website}
        />
        <Select
          label="Sponsorship type"
          name="sponsorshipType"
          required
          value={values.sponsorshipType}
          onChange={(e) => setField("sponsorshipType", e.target.value)}
          error={errors.sponsorshipType}
        >
          <option value="" disabled>
            Choose a type
          </option>
          {SPONSORSHIP_TYPES.map((type) => (
            <option key={type} value={type}>
              {sponsorshipTypeLabels[type]}
            </option>
          ))}
        </Select>
      </div>
      <Textarea
        label="Message"
        name="message"
        required
        rows={6}
        maxLength={4000}
        hint="Briefly describe your organization and the support you would like to offer."
        value={values.message}
        onChange={(e) => setField("message", e.target.value)}
        error={errors.message}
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
