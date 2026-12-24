import { handleApplication } from "@/lib/applicationHandler";
import {
  audienceLevelLabels,
  sessionModeLabels,
  speakerApplicationSchema,
  talkFormatLabels,
} from "@/lib/applications";

/** Speaker applications from /speak: emailed through Resend and added to the "Speakers" sheet. */
export async function POST(request: Request) {
  return handleApplication(request, {
    kind: "speaker",
    sheet: "Speakers",
    schema: speakerApplicationSchema,
    describe: (d) => ({
      subject: `Speaker application: ${d.talkTitle} (${d.fullName})`,
      replyTo: d.email,
      fields: [
        { label: "Full name", value: d.fullName },
        { label: "Email", value: d.email },
        { label: "Role and organization", value: d.roleOrganization },
        { label: "LinkedIn or portfolio", value: d.profileUrl },
        { label: "Talk title", value: d.talkTitle },
        { label: "Talk description", value: d.talkDescription, long: true },
        { label: "Format", value: talkFormatLabels[d.format] },
        { label: "Target audience level", value: audienceLevelLabels[d.audienceLevel] },
        { label: "Preferred mode", value: sessionModeLabels[d.mode] },
        { label: "Past speaking experience", value: d.experience, long: true },
      ],
    }),
  });
}
