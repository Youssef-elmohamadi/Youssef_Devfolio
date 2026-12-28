"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Your AdSense publisher ID.
export const ADSENSE_CLIENT = "ca-pub-8458875252916600";

// Slot IDs from AdSense > Ads > By ad unit. Replace each 0s value with the
// real slot ID of the matching unit. While a value is all zeros the slot
// renders nothing, so an unfilled slot is harmless.
export const AD_SLOTS = {
  articleSidebar: "3874306874",
  articleEnd: "1523475706",
  lessonEnd: "9477987345",
} as const;

const ARTICLE = /^\/(ar|en)\/blog\/[^/]+\/?$/;
const LESSON = /^\/(ar|en)\/courses\/[^/]+\/[^/]+\/?$/;

/**
 * Loads the AdSense library only on article pages and course lesson pages,
 * so the homepage and every other page get no ad code at all.
 * Mount it once in the root layout.
 */
export function AdSenseLoader() {
  const pathname = usePathname() ?? "";
  if (!ARTICLE.test(pathname) && !LESSON.test(pathname)) return null;

  return (
    <Script
      id="adsbygoogle-init"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}

type AdSlotProps = {
  slot: string;
  /** "auto" fills the width it is given; "rectangle" is a fixed 300x250. */
  format?: "auto" | "rectangle" | "vertical" | "horizontal";
  className?: string;
};

/** One ad unit. Renders nothing until its slot ID is filled in. */
export function AdSlot({ slot, format = "auto", className = "" }: AdSlotProps) {
  useEffect(() => {
    if (!slot || /^0+$/.test(slot)) return;
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] };
      w.adsbygoogle = w.adsbygoogle || [];
      w.adsbygoogle.push({});
    } catch {
      /* the script has not loaded yet; it will fill the slot when it does */
    }
  }, [slot]);

  if (!slot || /^0+$/.test(slot)) return null;

  return (
    <ins
      className={`adsbygoogle block ${className}`}
      style={{ display: "block" }}
      data-ad-client={ADSENSE_CLIENT}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}
