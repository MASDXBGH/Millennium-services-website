"use client";

import { ArrowUpRight, Star } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/ScrollMotion";
import { SITE_CONFIG } from "@/data/site-config";

interface GoogleReview {
  id: string;
  author: string;
  meta: string;
  rating: number;
  relativeTime: string;
  service: string;
  quote: string;
  initials: string;
  avatarBg: string;
}

// Verified reviews directly from Millennium Advisory Services' Google Business Profile.
// (Business-setup/company-formation reviews are intentionally excluded per brand separation.)
const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "rakesh",
    author: "Sri Rakesh",
    meta: "Google review",
    rating: 5,
    relativeTime: "2 months ago",
    service: "Titan Package · Student visa",
    initials: "SR",
    avatarBg: "bg-[#2e6f40]",
    quote:
      "I applied for my student visa through Millennium Advisory. I chose the Titan Package, and honestly, the entire process was handled better than I expected. Initially, I received a 30% scholarship, but my counselor, Mr. Rudham and the team, went the extra mile and got me a 40% scholarship. He also helped me with job placement, accommodation coordination, and the overall process from start to finish. Highly recommended for anyone planning to study in Dubai.",
  },
  {
    id: "salman",
    author: "Salman Khan",
    meta: "Google review",
    rating: 5,
    relativeTime: "3 months ago",
    service: "European work permit",
    initials: "SK",
    avatarBg: "bg-brand-blue",
    quote:
      "I had a wonderful experience with Millennium Advisory in Dubai. They guided me through every step of my European work permit process very clearly and answered all my questions with patience. What I liked most is their honest communication and regular follow-ups. Their office at Sheikh Zayed Road is very well managed and I highly recommend Millennium Advisory for visa, immigration, and documentation services in UAE.",
  },
];

function GoogleGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function GoogleReviewsSection() {
  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[660px]">
          <div className="sig-rule mb-5" />
          <h2
            id="google-reviews-heading"
            className="font-display text-[var(--text-heading)] font-semibold leading-[1.15] tracking-[-0.025em] text-ink-primary"
          >
            Verified Google reviews
          </h2>
          <p className="mt-3 text-base text-ink-secondary max-w-[58ch]">
            Feedback from students and professionals assisted by our Sheikh Zayed Road, Dubai advisory team.
          </p>
        </div>

        <a
          href={SITE_CONFIG.hqGoogleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg border border-border-strong bg-white px-5 text-sm font-medium text-ink-primary hover:border-brand-blue hover:text-brand-blue transition-colors w-fit shrink-0"
        >
          <GoogleGlyph />
          <span>Read all reviews on Google</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </Reveal>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {GOOGLE_REVIEWS.map((review) => (
          <StaggerItem key={review.id} className="flex">
            <article className="flex flex-1 flex-col justify-between rounded-2xl border border-border-hairline bg-white p-6 sm:p-7 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-[0_14px_34px_-18px_rgba(11,30,74,0.18)]">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${review.avatarBg}`}
                    >
                      {review.initials}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink-primary">
                        {review.author}
                      </h3>
                      <p className="text-sm text-ink-muted">{review.relativeTime}</p>
                    </div>
                  </div>
                  <GoogleGlyph />
                </div>

                <div
                  className="mt-4 flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-ink-primary">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-border-hairline flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-brand-blue">{review.service}</span>
                <span className="text-ink-muted">{review.meta}</span>
              </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
