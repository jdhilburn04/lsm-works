"use client";

import { Phone, Calendar } from "lucide-react";
import { siteConfig } from "@/content/data";

export function FloatingMobileCTA() {
  return (
    <div className="fixed bottom-6 right-4 z-50 flex gap-2 md:hidden" role="group" aria-label="Quick actions">
      <a
        href={siteConfig.phoneHref}
        className="flex items-center justify-center h-12 w-12 rounded-full bg-navy text-white shadow-lg shadow-navy/25 hover:bg-navy-light transition-colors duration-200"
        aria-label={`Call LSM at ${siteConfig.phone}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
      <a
        href="/book-a-call"
        className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-navy shadow-lg shadow-primary/25 hover:bg-accent transition-colors duration-200"
        aria-label="Book a call with LSM"
      >
        <Calendar className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
