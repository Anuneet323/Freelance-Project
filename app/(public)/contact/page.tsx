import React from "react";
import { dataService } from "@/lib/dataService";
import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, Globe } from "lucide-react";

export const revalidate = 0;

export default async function ContactPage() {
  const settings = await dataService.getSettings();

  return (
    <div className="pb-24">
      {/* Editorial Header */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 py-16 md:py-24 space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] font-medium text-muted-foreground">Inquiries</span>
        <h1 className="font-serif text-4xl md:text-6xl font-light font-light">Connect With Us</h1>
        <p className="max-w-xl text-sm md:text-base font-light text-muted-foreground leading-relaxed">
          We welcome conversations about residences, hospitality retreats, public master plans, and spatial concepts globally.
        </p>
      </section>

      {/* Main Grid Contact & Form */}
      <section className="mx-auto max-w-7xl px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        {/* Contact Info Details */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-light text-foreground border-b border-border pb-3">Office Information</h2>
            
            <div className="space-y-6 text-sm font-light text-muted-foreground">
              <div className="flex items-start space-x-4">
                <MapPin className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground uppercase tracking-widest text-xs">Studio Location</h3>
                  <p className="leading-relaxed">
                    {settings.contactAddress || "420 NW 11th Avenue, Portland, OR 97209, USA"}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground uppercase tracking-widest text-xs">Direct Email</h3>
                  <a href={`mailto:${settings.contactEmail}`} className="hover:underline text-foreground">
                    {settings.contactEmail || "info@sarmishthasingh.com"}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-5 w-5 text-foreground shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-foreground uppercase tracking-widest text-xs">Phone Inquiries</h3>
                  <a href={`tel:${settings.contactPhone}`} className="hover:underline text-foreground">
                    {settings.contactPhone || "+1 (503) 555-0198"}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground uppercase tracking-widest text-xs">Digital Portals</h3>
            <ul className="grid grid-cols-2 gap-4 text-sm font-light">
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
              {settings.socials?.website && (
                <li>
                  <a href={settings.socials.website} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
                    Alternate Site
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 border border-border p-8 md:p-12 bg-zinc-50 dark:bg-zinc-950">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
