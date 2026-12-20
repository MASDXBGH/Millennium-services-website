import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl, OFFICES, SITE_CONFIG } from "@/data/site-config";
import { CONTACT_SEO } from "@/data/seo";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: { absolute: CONTACT_SEO.title },
  description: CONTACT_SEO.description,
  keywords: CONTACT_SEO.keywords,
  alternates: { canonical: CONTACT_SEO.canonicalPath },
  openGraph: {
    title: CONTACT_SEO.title,
    description: CONTACT_SEO.description,
    url: `${SITE_CONFIG.url}${CONTACT_SEO.canonicalPath}`,
    type: "website",
  },
};

const contactBreadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
    { "@type": "ListItem", position: 2, name: "Offices and Contact", item: `${SITE_CONFIG.url}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbJsonLd) }}
      />
      <section className="bg-brand-navy text-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[680px]">
            <div className="mb-5 h-[2px] w-10 bg-brand-red" aria-hidden="true" />
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              Five global offices, one direct advisory desk
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 max-w-[56ch]">
              Meet our team at Hilal Bin Taraf Building on Sheikh Zayed Road, Dubai, or connect with our regional filing desks across India, Europe, and Canada.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Consultation Form */}
          <div className="lg:col-span-6 rounded-2xl border border-border-hairline bg-white p-6 sm:p-8">
            <div className="sig-rule mb-5" />
            <h2 className="font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-ink-primary">
              Schedule an assessment
            </h2>
            <p className="mt-1.5 text-sm text-ink-secondary">
              Responses are issued from our Dubai HQ within one business day.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          {/* HQ Details & Map Embed */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="rounded-2xl border border-border-hairline bg-surface-subtle p-6 sm:p-8">
              <div className="sig-rule mb-5" />
              <h2 className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] text-ink-primary">
                Dubai Headquarters
              </h2>
              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 text-brand-red shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <dd className="text-ink-primary">{SITE_CONFIG.hqAddress}</dd>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <dd>
                    <a href={SITE_CONFIG.phoneHref} className="tabular text-ink-primary hover:text-brand-blue transition-colors">
                      {SITE_CONFIG.phone}
                    </a>
                  </dd>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <dd>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="text-ink-primary hover:text-brand-blue transition-colors">
                      {SITE_CONFIG.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-5 text-sm font-medium">
                <a
                  href={SITE_CONFIG.hqGoogleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-blue hover:text-brand-blue-hover transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-primary hover:text-brand-red transition-colors"
                >
                  <span>Direct WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-border-hairline bg-surface-subtle h-[280px]">
              <iframe
                title="Millennium Advisory Services Dubai HQ map"
                src={SITE_CONFIG.hqMapEmbedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* All 5 Global Offices Directory */}
        <div className="mt-16 pt-12 border-t border-border-hairline">
          <h2 className="font-display text-[var(--text-heading)] font-semibold tracking-[-0.025em] text-ink-primary">
            Global office directory
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <article
                key={office.id}
                className="rounded-2xl border border-border-hairline bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="sig-rule mb-4" />
                  <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.015em] text-ink-primary">
                    {office.label}
                  </h3>
                  <p className="text-sm font-medium text-brand-blue">{office.country}</p>
                  <p className="mt-3 text-sm text-ink-primary">{office.role}</p>
                  <p className="mt-1.5 text-sm text-ink-secondary">{office.address}</p>
                  <p className="mt-3 text-sm text-ink-muted tabular">{office.hoursLabel}</p>
                </div>

                <ul className="mt-5 pt-4 border-t border-border-hairline space-y-1 text-sm text-ink-primary">
                  {office.primaryServices.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
