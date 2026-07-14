import { REVIEWS, REVIEW_STATS, type Review } from "@/lib/reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-label={`${rating} out of 5`} className="text-primary-deep tracking-widest text-base">
      {"★".repeat(rating)}
      <span className="text-border">{"☆".repeat(5 - rating)}</span>
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <div className="border border-border rounded-2xl bg-background shadow-hard-sm p-5 flex flex-col gap-3">
      <Stars rating={r.rating} />
      <p className="text-[14.5px] leading-relaxed text-foreground flex-1">{r.text}</p>
      <div className="border-t border-border pt-3 flex items-center justify-between gap-3">
        <span className="font-bold text-sm">{r.name}</span>
        {r.verified && (
          <span className="font-mono text-[11px] font-bold text-primary-deep tracking-wider">✓ VERIFIED</span>
        )}
      </div>
    </div>
  );
}

export function ReviewsGrid({
  title = "What people say",
  reviews = REVIEWS,
  showStats = true,
  columns = 4,
}: {
  title?: string;
  reviews?: Review[];
  showStats?: boolean;
  columns?: 2 | 4;
}) {
  const grid =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-6 pt-14 pb-4">
      <div className="flex items-baseline gap-4 flex-wrap">
        <h2 className="text-[30px] font-bold -tracking-[0.5px]">{title}</h2>
        {showStats && (
          <div className="flex items-center gap-2">
            <Stars rating={5} />
            <span className="font-mono text-[13px] font-bold">
              {REVIEW_STATS.average} · {REVIEW_STATS.count} reviews
            </span>
          </div>
        )}
      </div>
      <div className={`mt-5 grid ${grid} gap-4`}>
        {reviews.map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
    </section>
  );
}