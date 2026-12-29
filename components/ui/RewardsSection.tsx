import type { ReactNode } from "react";
import { ButtonLink } from "./Button";
import { QrCode } from "./QrCode";
import { Section } from "./Section";
import { Eyebrow, Hl } from "./SectionHeading";
import "./rewards.css";

const rewards = [
  { value: "$449", label: "AWS Skill Builder Premium", detail: "For a year" },
  { value: "$30", label: "AWS Credits", detail: "$10 at 7 badges · $20 at 14 badges" },
  { value: "$100", label: "AWS Certification exam voucher", detail: "At 21 badges" },
];

/**
 * "Unlock up to $579": the AWS student rewards with a QR code to AWS Builder Center.
 * `href` is the Builder Center link from Admin › Settings (it carries the chapter's invite),
 * so the QR code and the button always point at the same place.
 */
export function RewardsSection({ href, notice }: { href: string; notice?: ReactNode }) {
  return (
    <Section tone="deep" texture glow="left" labelledBy="rewards-title">
      <div className="rw-grid">
        <div className="rw-copy">
          <Eyebrow>AWS Builder Center · For students</Eyebrow>
          <h2 id="rewards-title" className="rw-title">
            <span className="rw-title-main">
              Unlock up to <Hl>$579</Hl>
            </span>{" "}
            <span className="rw-title-sub">in AWS Student Rewards.</span>
          </h2>
          <p className="rw-lede">
            Sign up for AWS Builder Center with the QR code, create your AWS Builder ID, and get verified as a
            student to unlock benefits.
          </p>
          {notice}

          <ul className="rw-list">
            {rewards.map((r) => (
              <li key={r.value} className="rw-item">
                <span className="rw-value">{r.value}</span>
                <span className="rw-text">
                  <span className="rw-label">{r.label}</span>
                  <span className="rw-detail">{r.detail}</span>
                </span>
              </li>
            ))}
          </ul>

          <p className="rw-callout">
            That&apos;s up to <strong>$579</strong> in student benefits! Don&apos;t miss out.
          </p>
          <div className="rw-actions">
            <ButtonLink href={href} icon="external">
              Sign up on Builder Center
            </ButtonLink>
            <p className="rw-fine">Values as published by the AWS student rewards programme.</p>
          </div>
        </div>

        <div className="rw-qr-wrap">
          {/* The card is also a link: on a phone you can't scan your own screen. */}
          <a href={href} target="_blank" rel="noopener noreferrer" className="rw-qr">
            <QrCode value={href} className="rw-qr-code" />
            <span className="rw-qr-caption">Scan to sign up</span>
            <span className="rw-qr-link">builder.aws.com</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </Section>
  );
}
