"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { GRILL_ME_URL } from "@/lib/grillMe";

function hit(event: "view" | "grill", path: string) {
  navigator.sendBeacon?.("/api/hit", JSON.stringify({ event, path }));
}

/** Counts page views. No cookies, nothing about the visitor is sent. */
export function Track() {
  const path = usePathname();
  useEffect(() => hit("view", path), [path]);
  return null;
}

/** Link to Xander-Grills-Me that counts the click against the page it was on. */
export function GrillMeLink({ className, children }: { className?: string; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <a
      href={GRILL_ME_URL}
      target="_blank"
      rel="noreferrer"
      onClick={() => hit("grill", path)}
      className={className}
    >
      {children}
    </a>
  );
}
