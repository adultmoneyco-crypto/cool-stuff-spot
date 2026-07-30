import { useMemo, useState } from "react";
import {
  HOMEPAGE_REVIEWS,
  HOMEPAGE_REVIEW_KEYS,
  REVIEW_STATS,
  type Review,
} from "@/lib/reviews";
import { useReviewPhotos, allocatePhotos } from "@/hooks/useReviewPhotos";

export function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span aria-label={`${rating} out of 5`} className="text-primary-deep tracking-widest text-base">
      {"★".repeat(full)}
      <span className="text-border">{"☆".repeat(Math.max(0, 5 - full))}</span>
    </span>
  );
}

export function ReviewCard({ r, photo }: { r: Review; photo?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-2xl bg-background shadow-hard-sm p-5 flex flex-col gap-3">
      <Stars rating={r.rating} />
      <p className="text-[14.5px] leading-relaxed text-foreground flex-1">{r.text}</p>
      {photo && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="self-start rounded-lg border border-border overflow-hidden hover:opacity-90"
          aria-label="View customer photo"
        >
          <img src={photo} alt="Customer photo" loading="lazy" decoding="async" className="h-20 w-20 object-cover" />
        </button>
      )}
      {open && photo && (
        <div
          className="fixed inset-0 z-50 bg-foreground/70 flex items-center justify-center p-6"
          onClick={() => setOpen(false)}
          role="presentation"
        >
          <img src={photo} alt="Customer photo" className="max-h-[80vh] max-w-full rounded-xl border border-border" />
        </div>
      )}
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
  columns = 4,
}: {
  title?: string;
  columns?: 2 | 4;
}) {
  const { data: photos } = useReviewPhotos();
  const reviews = HOMEPAGE_REVIEWS;

  const photoByIndex = useMemo(() => {
    if (!photos?.length) return {} as Record<number, string>;
    const map: Record<number, string> = {};
    for (const key of ["chill-lights", "binge-engine", "duckeys"]) {
      const positions = HOMEPAGE_REVIEW_KEYS.reduce<number[]>(
        (acc, k, i) => (k === key ? [...acc, i] : acc),
        [],
      );
      const local = allocatePhotos(photos, key, positions.length);
      for (const [localIdx, url] of Object.entries(local)) {
        map[positions[Number(localIdx)]] = url;
      }
    }
    return map;
  }, [photos]);

  const grid =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-6 pt-14 pb-4">
      <div className="flex items-baseline gap-4 flex-wrap">
        <h2 className="text-[30px] font-bold -tracking-[0.5px]">{title}</h2>
        <div className="flex items-center gap-2">
          <Stars rating={REVIEW_STATS.average} />
          <span className="font-mono text-[13px] font-bold">
            {REVIEW_STATS.average} · {REVIEW_STATS.count} reviews
          </span>
        </div>
      </div>
      <div className={`mt-5 grid ${grid} gap-4`}>
        {reviews.map((r, i) => (
          <ReviewCard key={i} r={r} photo={photoByIndex[i]} />
        ))}
      </div>
    </section>
  );
}