/**
 * The lanyard: two fabric straps folded over the rod, converging into a metal clasp with a
 * swivel hook that goes through the card's slot. Geometry is in px; the rod centre is at y = 14
 * (`--idc-rod-y`) and the hook ends at y ≈ 206, inside the slot of a card placed at y = 186.
 */

const STRAP_TEXT = "AWS STUDENT BUILDER GROUP · MYU · AWS STUDENT BUILDER GROUP";

// Left strap; the right one is the same shape mirrored around x = 70.
const STRAP = "M34 14 Q34 5 44 5 Q54 5 54 14 L70 138 L58 138 Z";
const FOLD = "M34 14 Q34 5 44 5 Q54 5 54 14 L55.05 22 L35.57 22 Z";

/** Gradients, the fabric weave and the text paths, defined once per page for every lanyard. */
export function LanyardDefs() {
  return (
    <svg aria-hidden focusable="false" className="idc-defs">
      <defs>
        <pattern id="idc-weave" width="3" height="2.4" patternUnits="userSpaceOnUse">
          <rect width="3" height="0.8" fill="#ffffff" fillOpacity="0.045" />
          <rect y="1.2" width="1.5" height="0.6" fill="#000000" fillOpacity="0.18" />
        </pattern>
        <linearGradient id="idc-strap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#222b2d" />
          <stop offset="1" stopColor="#171e20" />
        </linearGradient>
        <linearGradient id="idc-fold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.3" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="0.55" stopColor="#000000" stopOpacity="0.38" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="idc-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3a4341" />
          <stop offset="0.22" stopColor="#aab4b1" />
          <stop offset="0.38" stopColor="#f2f5f4" />
          <stop offset="0.52" stopColor="#c3cbc9" />
          <stop offset="0.76" stopColor="#6f7a77" />
          <stop offset="1" stopColor="#2c3432" />
        </linearGradient>
        <linearGradient id="idc-metal-cap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.2" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.8" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>
        <path id="idc-path-l" d="M44.6 19 L64.2 138" />
        <path id="idc-path-r" d="M95.4 19 L75.8 138" />
      </defs>
    </svg>
  );
}

function StrapShape() {
  return (
    <>
      <path d={STRAP} fill="url(#idc-strap)" />
      <path d={STRAP} fill="url(#idc-weave)" />
      <path d={STRAP} fill="none" stroke="#000000" strokeOpacity="0.45" strokeWidth="0.6" />
      {/* thin green edge stripes */}
      <path className="idc-stripe" d="M36.4 11 L59.9 138 M51.6 11 L68.1 138" />
    </>
  );
}

export function Lanyard() {
  return (
    <svg aria-hidden focusable="false" className="idc-lanyard" viewBox="0 0 140 212">
      {/* straps, folded over the rod */}
      <StrapShape />
      <g transform="matrix(-1 0 0 1 140 0)">
        <StrapShape />
      </g>
      <text className="idc-strap-text" dominantBaseline="central">
        <textPath href="#idc-path-l" startOffset="4">
          {STRAP_TEXT}
        </textPath>
      </text>
      <text className="idc-strap-text" dominantBaseline="central">
        <textPath href="#idc-path-r" startOffset="4">
          {STRAP_TEXT}
        </textPath>
      </text>
      <path d={FOLD} fill="url(#idc-fold)" />
      <path d={FOLD} fill="url(#idc-fold)" transform="matrix(-1 0 0 1 140 0)" />

      {/* clasp: a ridged metal barrel */}
      <rect x="55" y="132" width="30" height="22" rx="4" fill="url(#idc-metal)" />
      <rect x="55" y="132" width="30" height="22" rx="4" fill="url(#idc-metal-cap)" />
      <rect x="55" y="139" width="30" height="1.2" fill="#000000" fillOpacity="0.45" />
      <rect x="55" y="140.2" width="30" height="0.8" fill="#ffffff" fillOpacity="0.22" />
      <rect x="55" y="146" width="30" height="1.2" fill="#000000" fillOpacity="0.45" />
      <rect x="55" y="147.2" width="30" height="0.8" fill="#ffffff" fillOpacity="0.22" />
      <rect
        x="55"
        y="132"
        width="30"
        height="22"
        rx="4"
        fill="none"
        stroke="#000000"
        strokeOpacity="0.4"
        strokeWidth="0.6"
      />

      {/* swivel: neck, ring and the clip that goes through the card slot */}
      <rect x="65.5" y="154" width="9" height="6" fill="url(#idc-metal)" />
      <circle cx="70" cy="164.5" r="4.6" fill="none" stroke="url(#idc-metal)" strokeWidth="2.4" />
      <rect
        x="64.5"
        y="168.5"
        width="11"
        height="38"
        rx="5.5"
        fill="none"
        stroke="url(#idc-metal)"
        strokeWidth="2.6"
      />
      <path d="M70 171 L70 190" stroke="#f2f5f4" strokeOpacity="0.55" strokeWidth="1" />
    </svg>
  );
}
