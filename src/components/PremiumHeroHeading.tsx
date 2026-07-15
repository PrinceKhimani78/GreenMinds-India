"use client";

import React from "react";

// ─────────────────────────────────────────────────────────────────────────────
// AccentHighlight
// Reusable green text + animated hand-drawn SVG underline.
// Export this separately so it can be embedded inside motion.h1 wrappers
// (like the home page Hero) without nesting <h1> inside <h1>.
// ─────────────────────────────────────────────────────────────────────────────
export function AccentHighlight({ children }: { children: React.ReactNode }) {
  return (
    <span className="phh-highlight gradient-heading">
      {children}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PremiumHeroHeading
// Full <h1> component. Use on pages that don't already have a motion wrapper.
// Props:
//   titleBefore    – text before the highlighted phrase
//   highlightedText – the phrase that gets the green + underline treatment
//   titleAfter     – text after the highlighted phrase
//   breakBefore    – insert <br /> between titleBefore and the highlight
//   breakAfter     – insert <br /> between the highlight and titleAfter
// ─────────────────────────────────────────────────────────────────────────────
interface PremiumHeroHeadingProps {
  titleBefore?: string;
  highlightedText: string;
  titleAfter?: string;
  breakBefore?: boolean;
  breakAfter?: boolean;
  className?: string;
}

export default function PremiumHeroHeading({
  titleBefore,
  highlightedText,
  titleAfter,
  breakBefore = false,
  breakAfter = false,
  className = "",
}: PremiumHeroHeadingProps) {
  return (
    <h1 className={`phh-root${className ? ` ${className}` : ""}`}>
      {titleBefore && (
        <>
          {titleBefore}
          {breakBefore ? <br /> : " "}
        </>
      )}
      <AccentHighlight>{highlightedText}</AccentHighlight>
      {titleAfter && (
        <>
          {breakAfter ? <br /> : " "}
          {titleAfter}
        </>
      )}
    </h1>
  );
}
