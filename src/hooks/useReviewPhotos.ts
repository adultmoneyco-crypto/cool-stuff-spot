import { useQuery } from "@tanstack/react-query";
import { listReviewPhotos, type ReviewPhoto } from "@/lib/reviewPhotos.functions";

export function useReviewPhotos() {
  return useQuery({
    queryKey: ["review-photos"],
    queryFn: () => listReviewPhotos(),
    staleTime: 5 * 60_000,
  });
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Spread a product's photos across 2 to 3 reviews, deterministically so the
 * pairing stays identical between the server render and the browser.
 */
export function allocatePhotos(
  photos: ReviewPhoto[],
  productKey: string,
  reviewCount: number,
): Record<number, string> {
  const pool = photos.filter((p) => p.productKey === productKey);
  if (!pool.length || !reviewCount) return {};
  const slots = Math.min(pool.length, reviewCount, 2 + (hash(productKey) % 2));
  const map: Record<number, string> = {};
  const used = new Set<number>();
  for (let i = 0; i < slots; i++) {
    let idx = hash(`${productKey}:${pool[i].id}`) % reviewCount;
    let guard = 0;
    while (used.has(idx) && guard < reviewCount) {
      idx = (idx + 1) % reviewCount;
      guard++;
    }
    used.add(idx);
    map[idx] = pool[i].url;
  }
  return map;
}