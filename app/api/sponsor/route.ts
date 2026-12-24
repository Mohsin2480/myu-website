import { handleApplication } from "@/lib/applicationHandler";
import { sponsorApplicationSchema, sponsorshipTypeLabels } from "@/lib/applications";

/** Sponsorship applications from /sponsor: emailed through Resend and added to the "Sponsors" sheet. */
export async function POST(request: Request) {
  return handleApplication(request, {
    kind: "sponsor",
    sheet: "Sponsors",
    schema: sponsorApplicationSchema,
    describe: (d) => ({
      subject: `Sponsorship application: ${d.companyName} (${sponsorshipTypeLabels[d.sponsorshipType]})`,
      replyTo: d.workEmail,
      fields: [
        { label: "Company", value: d.companyName },
        { label: "Contact person", value: d.contactPerson },
        { label: "Work email", value: d.workEmail },
        { label: "Phone", value: d.phone },
        { label: "Website", value: d.website },
        { label: "Sponsorship type", value: sponsorshipTypeLabels[d.sponsorshipType] },
        { label: "Message", value: d.message, long: true },
      ],
    }),
  });
}
