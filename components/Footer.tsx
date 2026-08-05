"use client";

import React from "react";
import Link from "next/link";

interface FooterProps {
  settings: {
    contactEmail: string;
    contactPhone: string;
    contactAddress: string;
    socials?: {
      instagram?: string;
      linkedin?: string;
      behance?: string;
      website?: string;
    };
  };
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="bg-card border border-border/40 p-8 md:p-16 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            {/* Brand Column */}
            <div className="md:col-span-2 space-y-6">
              <Link href="/" className="flex items-center space-x-4 group w-fit">
                <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-base font-semibold tracking-wider transition-transform duration-500 group-hover:rotate-[360deg] border border-border shadow-sm">
                  SC
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-lg md:text-2xl tracking-wide font-normal text-foreground leading-tight">
                    Sarmishtha Singh Chauhan
                  </span>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-muted-foreground font-light mt-0.5">
                    Architectural Portfolio
                  </span>
                </div>
              </Link>
              <p className="max-w-md text-base text-muted-foreground font-light leading-relaxed">
                Bespoke building & interior design. We shape environments that marry spatial geometry, daylight rhythms, and structural clarity.
              </p>
            </div>

            {/* Office Details */}
            <div className="space-y-4">
              <h3 className="text-xs tracking-[0.25em] uppercase font-semibold text-muted-foreground">Office</h3>
              <p className="text-base font-light leading-relaxed text-muted-foreground">
                {settings.contactAddress || (
                  <>
                    420 NW 11th Avenue<br />
                    Portland, OR 97209<br />
                    United States
                  </>
                )}
              </p>
              <p className="text-base font-light text-muted-foreground space-y-1">
                <a href={`mailto:${settings.contactEmail}`} className="block hover:underline hover:text-foreground">
                  {settings.contactEmail || "info@sarmishthasingh.com"}
                </a>
                <span className="block">{settings.contactPhone || "+1 (503) 555-0198"}</span>
              </p>
            </div>

            {/* Social Navigation */}
            <div className="space-y-4">
              <h3 className="text-xs tracking-[0.25em] uppercase font-semibold text-muted-foreground">Follow</h3>
              <ul className="space-y-2 text-base font-light tracking-wider">
                {settings.socials?.instagram && (
                  <li>
                    <a href={settings.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
                      Instagram
                    </a>
                  </li>
                )}
                {settings.socials?.linkedin && (
                  <li>
                    <a href={settings.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
                      LinkedIn
                    </a>
                  </li>
                )}
                {settings.socials?.behance && (
                  <li>
                    <a href={settings.socials.behance} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
                      Behance
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between border-t border-border/40 pt-8 md:flex-row space-y-4 md:space-y-0">
            <span className="text-xs tracking-[0.1em] text-muted-foreground font-light">
              &copy; {new Date().getFullYear()} Sarmishtha Singh Chauhan. All rights reserved.
            </span>
            <span className="text-xs tracking-[0.1em] text-muted-foreground font-light uppercase">
              Tectonic Integrity &bull; Editorial Precision
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
