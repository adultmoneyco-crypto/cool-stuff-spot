// Deterministic pseudo-random values per product that rotate every N hours.
// Same product + same time bucket => same output on SSR and client.

function hash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function bucketed(id: string, bucketHours: number, salt: string): number {
  const bucket = Math.floor(Date.now() / (bucketHours * 3600_000));
  return hash(`${salt}:${id}:${bucket}`);
}

/** 4–19 units, rotates every 3h. */
export function stockLeft(id: string, bucketHours = 3): number {
  return 4 + (bucketed(id, bucketHours, "stock") % 16);
}

/** 30–55%, snapped to 5, rotates every 6h. */
export function discountPct(id: string, bucketHours = 6): number {
  const steps = bucketed(id, bucketHours, "disc") % 6; // 0..5
  return 30 + steps * 5;
}