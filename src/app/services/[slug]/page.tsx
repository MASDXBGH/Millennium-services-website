import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { GBS_COURSES, SERVICE_PILLARS } from "@/data/programs";
import { buildFaqJsonLd, SERVICE_FAQS, SERVICE_SEO } from "@/data/seo";
import { SITE_CONFIG } from "@/data/site-config";
import { ServiceCtaButton } from "@/components/services/ServiceCtaButton";
import { FaqSection } from "@/components/home/FaqSection";

const GOAL_MAP = {
  education: "study",
  "work-permits": "work",
  residency: "residency",
  "business-setup": "business",
} as const;

export function generateStaticParams() {
  return SERVICE_PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = SERVICE_PILLARS.find((p) => p.slug === slug);
  if (!pillar) return { title: "Service | Millennium Advisory Services" };
  const seo = SERVICE_SEO[pillar.slug];
  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: seo.canonicalPath },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `${SITE_CONFIG.url}${seo.canonicalPath}`,
      type: "website",
      images: [{ url: pillar.image, alt: pillar.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [pillar.image],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = SERVICE_PILLARS.find((p) => p.slug === slug);
  if (!pillar) notFound();

  const seo = SERVICE_SEO[pillar.slug];
  const faqs = SERVICE_FAQS[pillar.slug];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pillar.title,
    description: seo.description,
    url: `${SITE_CONFIG.url}${seo.canonicalPath}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.brandName,
    },
    areaServed: "United Arab Emirates",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: pillar.title, item: `${SITE_CONFIG.url}${seo.canonicalPath}` },
    ],
  };

  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceJsonLd, breadcrumbJsonLd, faqJsonLd]) }}
      />
      <section className="relative bg-brand-navy text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={pillar.image}
            alt={pillar.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(96deg, rgba(11, 30, 74, 0.96) 0%, rgba(11, 30, 74, 0.85) 55%, rgba(11, 30, 74, 0.65) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span>Back to overview</span>
          </Link>

          <div className="mt-8 max-w-[740px]">
            <div className="mb-5 h-[2px] w-10 bg-brand-red" aria-hidden="true" />
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              {pillar.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 max-w-[60ch]">
              {pillar.heroLead}
            </p>
            <div className="mt-8">
              <ServiceCtaButton
                label="Request eligibility assessment"
                routeTitle={pillar.title}
                goal={GOAL_MAP[pillar.slug]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="space-y-10">
          {pillar.programs.map((prog) => (
            <article
              key={prog.id}
              className="rounded-2xl border border-border-hairline bg-white p-6 sm:p-8 lg:p-10"
            >
              <div className="sig-rule mb-6" />
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="font-display text-[1.5rem] font-semibold tracking-[-0.02em] text-ink-primary">
                    {prog.title}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-brand-blue">{prog.region}</p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 border-y border-border-hairline py-4 text-sm">
                    <div>
                      <p className="text-ink-muted">Estimated timeframe</p>
                      <p className="mt-0.5 font-semibold text-ink-primary tabular">{prog.timeframe}</p>
                    </div>
                    <div>
                      <p className="text-ink-muted">Fee structure</p>
                      <p className="mt-0.5 font-semibold text-brand-red tabular">{prog.feeSummary}</p>
                    </div>
                  </div>

                  {prog.salaryOrBenefit && (
                    <p className="mt-4 text-sm font-medium text-ink-primary">
                      {prog.salaryOrBenefit}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {prog.benefits.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                        <Check className="h-4 w-4 mt-0.5 text-brand-blue shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-border-hairline flex flex-col justify-between">
                  {prog.instalments && prog.instalments.length > 0 ? (
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink-primary">
                        Milestone instalment schedule
                      </h3>
                      <table className="mt-4 w-full border-collapse text-sm">
                        <thead>
                          <tr className="border-b border-border-hairline text-left">
                            <th className="py-2.5 pr-4 font-medium text-ink-muted">Milestone</th>
                            <th className="py-2.5 text-right font-medium text-ink-muted">Amount</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-hairline">
                          {prog.instalments.map((row) => (
                            <tr key={row.stage}>
                              <td className="py-3 pr-4 text-ink-primary">{row.stage}</td>
                              <td className="py-3 text-right font-semibold text-ink-primary tabular whitespace-nowrap">
                                {row.amount}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-surface-subtle border border-border-hairline p-6">
                      <h3 className="font-display text-base font-semibold text-ink-primary">
                        Tailored advisory quote
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        Final fees depend on corporate activity, visa quota, or intake requirements. Book a quick eligibility call with our Dubai HQ desk for a written breakdown.
                      </p>
                    </div>
                  )}

                  <div className="mt-6">
                    <Link
                      href="/contact"
                      className="text-sm font-medium text-brand-blue hover:text-brand-blue-hover transition-colors"
                    >
                      Speak with an advisor about {prog.title}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GBS Dubai Course Catalog on Education Page */}
        {pillar.slug === "education" && (
          <div className="mt-16 pt-12 border-t border-border-hairline">
            <h2 className="font-display text-[var(--text-heading)] font-semibold tracking-[-0.025em] text-ink-primary">
              GBS Dubai academic directory
            </h2>
            <p className="mt-2 text-base text-ink-secondary max-w-[60ch]">
              Career-focused diplomas, Higher National Diplomas (HND), and professional accountancy programs offered in Dubai.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {GBS_COURSES.map((group) => (
                <div
                  key={group.category}
                  className="rounded-2xl border border-border-hairline bg-surface-subtle p-6"
                >
                  <div className="sig-rule mb-4" />
                  <h3 className="font-display text-base font-semibold text-ink-primary">
                    {group.category}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <FaqSection
        id={`faq-${pillar.slug}`}
        title={`Questions about ${pillar.shortTitle.toLowerCase()}`}
        lead="Key timelines, eligibility requirements, and milestone procedures for applicants filing through our Dubai headquarters."
        items={faqs}
      />
    </>
  );
}
