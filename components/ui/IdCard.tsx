import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import type { ComponentType, CSSProperties, ReactNode } from "react";
import mark from "@/public/brand/mark.png";
import { initials, splitName, type IdCardData, type IdCardLink } from "@/lib/teamCards";
import { IdCardSwing } from "./IdCardSwing";
import { Lanyard } from "./Lanyard";
import { GitHubIcon, InstagramIcon, LinkedInIcon } from "./icons";
import "./id-card.css";

const ICONS: Record<IdCardLink["kind"], ComponentType<{ className?: string }>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
  email: Mail,
};

/**
 * One team member as an ID card on a lanyard. Render inside `<IdCardRack>`, which draws the rod.
 * `index` staggers the drop-in so the cards don't land in step.
 */
export function IdCard({ card, index }: { card: IdCardData; index: number }) {
  const { first, rest } = splitName(card.name);
  const motion = {
    "--i": Math.min(index, 10),
    "--v": index % 3,
    "--dir": index % 2 ? -1 : 1,
  } as CSSProperties;

  return (
    <li className="idc-slot">
      <span aria-hidden className="idc-rod" />
      <div className="idc-hanger" style={motion}>
        <IdCardSwing>
          <Lanyard />
          <article className="idc-card">
            <div aria-hidden className="idc-portrait">
              {card.photo ? (
                <div className="idc-photo">
                  <Image
                    src={card.photo.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 260px, (min-width: 640px) 290px, 296px"
                    loading={index < 4 ? "eager" : "lazy"}
                    placeholder={card.photo.blur ? "blur" : "empty"}
                    blurDataURL={card.photo.blur}
                  />
                </div>
              ) : (
                <span className="idc-initials">{initials(card.name)}</span>
              )}
            </div>
            <div aria-hidden className="idc-scrim" />
            <span aria-hidden className="idc-hole" />
            <span aria-hidden className="idc-cells">
              <span />
              <span />
              <span />
            </span>
            {card.isSample ? <span className="idc-tag">Sample</span> : null}

            <div aria-hidden className="idc-space" />
            <div className="idc-body">
              <p className="idc-team">{card.team}</p>
              <h3 className="idc-name">
                <Link href={card.href}>
                  <span className="idc-first">{first}</span>
                  {rest ? (
                    <>
                      {" "}
                      <span className="idc-last">{rest}</span>
                    </>
                  ) : null}
                </Link>
              </h3>
              <p className="idc-role">{card.role}</p>
              {card.links.length ? (
                <ul aria-label={`${card.name}'s links`} className="idc-links">
                  {card.links.map(({ kind, label, href }) => {
                    const Icon = ICONS[kind];
                    const external = kind !== "email";
                    return (
                      <li key={kind}>
                        <a
                          href={href}
                          className="idc-link"
                          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          <Icon />
                          <span className="sr-only">
                            {card.name} on {label}
                            {external ? " (opens in a new tab)" : ""}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
              <hr className="idc-divider" />
              <div className="idc-foot">
                <span aria-hidden className="idc-org">
                  <Image src={mark} alt="" className="idc-chip" sizes="40px" />
                  <span className="idc-org-name">
                    AWS Student
                    <br />
                    Builder Group
                    <br />
                    <b>MYU</b>
                  </span>
                </span>
                <p className="idc-id">
                  <span className="idc-id-key">ID</span>
                  <span className="idc-id-value">{card.memberId}</span>
                </p>
              </div>
            </div>
            <span aria-hidden className="idc-glare" />
          </article>
        </IdCardSwing>
      </div>
    </li>
  );
}

/** A group of cards; every row of it gets its own rod. */
export function IdCardRack({ children }: { children: ReactNode }) {
  return (
    <div className="idc-rack">
      <ul className="idc-grid">{children}</ul>
    </div>
  );
}
