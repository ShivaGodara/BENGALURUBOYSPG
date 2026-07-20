import { Star, User, ArrowRight } from 'lucide-react';
import SectionNumber from './ui/SectionNumber';
import CornerBrackets from './ui/CornerBrackets';
import Reveal from './ui/Reveal';
import { property } from '../data/property';

/**
 * Reviews come from src/data/property.js → reviews[], reproduced verbatim.
 *
 * A card renders as a real review only when `source !== 'placeholder'`. Star
 * ratings are deliberately suppressed on placeholder cards — showing five copper
 * stars above an unattributed quote would be a fabricated rating, and that is
 * exactly the trust the rest of this site is trying to earn. Keep that behaviour
 * if you ever add a placeholder card back.
 */
export default function Reviews() {
  const hasRealReviews = property.reviews.some((r) => r.source !== 'placeholder');

  return (
    <section id="reviews" className="border-y border-hairline bg-bg-elevated py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <SectionNumber number="06" label="Residents" />

        <h2 className="display-lg max-w-3xl text-[clamp(1.9rem,4.2vw,2.9rem)] text-ink">
          What residents say
        </h2>

        {!hasRealReviews && (
          <p className="mt-5 max-w-measure text-[15px] leading-relaxed text-ink-muted">
            The residence is new, so there are no verified resident reviews yet. Rather
            than fill this space with words nobody said, we&rsquo;ve left it marked. Real
            reviews go up here once residents have lived a full month and agreed to be
            quoted by name.
          </p>
        )}

        <Reveal className="mt-12 grid gap-6 md:grid-cols-2">
          {property.reviews.map((review) => {
            const isPlaceholder = review.source === 'placeholder';

            return (
              <article
                key={review.id}
                className="relative rounded-md border border-hairline bg-bg p-7"
              >
                {isPlaceholder && <CornerBrackets className="absolute inset-0" />}

                {isPlaceholder ? (
                  <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent-ink">
                    Placeholder · awaiting real review
                  </p>
                ) : (
                  <div className="mb-5 flex gap-1" aria-label={`${review.rating || 5} out of 5 stars`}>
                    {Array.from({ length: review.rating || 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-accent text-accent-deep"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                )}

                <blockquote className="text-[15px] leading-relaxed text-ink-muted">
                  {review.quote}
                </blockquote>

                <div className="mt-7 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-hairline text-ink-soft">
                    {review.photo ? (
                      <img
                        src={review.photo}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full rounded-full object-cover"
                      />
                    ) : (
                      <User size={15} aria-hidden="true" />
                    )}
                  </span>
                  <div>
                    <p className="text-[14px] font-medium text-ink">{review.name}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      {review.role}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>

        {/* TODO: [PLACEHOLDER GOOGLE BUSINESS PROFILE] set property.googleBusinessUrl
            once the profile is live; this becomes a real link automatically. */}
        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          {property.googleBusinessUrl ? (
            <a
              href={property.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-ink underline underline-offset-4 transition-colors hover:text-accent-deep"
            >
              Read all reviews on Google
              <ArrowRight size={13} aria-hidden="true" />
            </a>
          ) : (
            'More on Google — link added at launch →'
          )}
        </p>
      </div>
    </section>
  );
}
