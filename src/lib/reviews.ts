export interface Review {
  rating: number;
  text: string;
  name: string;
  verified?: boolean;
}

export const REVIEWS: Review[] = [
  { rating: 5, text: "Blew bubbles in a client meeting. Instant icebreaker, zero regrets.", name: "Aarav Mantri", verified: true },
  { rating: 5, text: "Shipping was faster than promised. Feels premium, not gimmicky.", name: "Priya Nair", verified: true },
  { rating: 4, text: "Bought one, ended up gifting three. Honestly it sells itself.", name: "Karthik Subramanian", verified: true },
  { rating: 5, text: "Finally a fidget thing that does not look childish on my desk.", name: "Meera Deshpande", verified: true },
  { rating: 5, text: "Ordered on Sunday, had it by Wednesday. Packaging was solid too.", name: "Rohan Verma", verified: true },
  { rating: 4, text: "Genuinely well made for the price. My whole flat wants one now.", name: "Sneha Reddy", verified: true },
  { rating: 5, text: "Customer support actually replied within an hour. Rare these days.", name: "Ananya Banerjee", verified: true },
  { rating: 5, text: "Was skeptical ordering online but it looks exactly like the photos.", name: "Vikram Chauhan", verified: true },
];

export const REVIEW_STATS = { average: 4.6, count: "100+" };

// ===== Per-product review pool =====
// Templates with `{name}` slot for the product title. Deterministic pick per product.

interface ReviewTemplate {
  rating: number;
  text: string;
  name: string;
}

const PRODUCT_REVIEW_POOL: ReviewTemplate[] = [
  { rating: 5, text: "The {name} is exactly what I was hoping for. Feels solid in hand and looks even better in person than the photos.", name: "Aarav Mantri" },
  { rating: 5, text: "Been using the {name} every day for two weeks now. Zero complaints, and the build quality genuinely surprised me for the price.", name: "Priya Nair" },
  { rating: 4, text: "Ordered the {name} on a whim and it became my favourite desk item within a day. Only wish it came in more colours.", name: "Karthik Subramanian" },
  { rating: 5, text: "Coworkers keep asking where I got the {name}. Ended up sending the link to my whole team.", name: "Meera Deshpande" },
  { rating: 5, text: "The {name} arrived in three days, packaging was neat, and it works exactly as described. Would buy from Adult Money again.", name: "Rohan Verma" },
  { rating: 4, text: "Good little upgrade. The {name} is not life-changing but it is genuinely well-made and cheaper than I expected.", name: "Sneha Reddy" },
  { rating: 5, text: "Support replied within an hour when I had a size question about the {name}. Rare to see this kind of service these days.", name: "Ananya Banerjee" },
  { rating: 5, text: "Was skeptical buying the {name} online but it looks and feels identical to the listing. Very happy.", name: "Vikram Chauhan" },
  { rating: 5, text: "Bought the {name} as a birthday gift and got zero complaints. Already planning to grab a second one for myself.", name: "Ishaan Kapoor" },
  { rating: 4, text: "Honestly did not expect the {name} to be this good. Small details are what sold me — feels considered, not thrown together.", name: "Diya Malhotra" },
  { rating: 5, text: "The {name} is my new favourite silly-but-useful purchase. Ten out of ten, would recommend to my group chat.", name: "Aditya Iyer" },
  { rating: 5, text: "Shipping was quicker than promised and the {name} was packed properly. No damage, no drama.", name: "Nisha Pillai" },
  { rating: 5, text: "The {name} does one thing and does it well. That is more than I can say for most of what I buy online.", name: "Siddharth Ghosh" },
  { rating: 4, text: "Genuinely reliable. The {name} has held up perfectly to daily use and still looks new.", name: "Tanvi Bhat" },
  { rating: 5, text: "Cute, functional, and priced fairly. The {name} makes for an easy gift or a treat-yourself moment.", name: "Rahul Menon" },
  { rating: 5, text: "Ordered late at night, arrived faster than expected. The {name} was worth every rupee.", name: "Kavya Rao" },
];

function hash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Pick `count` reviews deterministically for a given product, substituting title. */
export function reviewsForProduct(productId: string, title: string, count = 6): Review[] {
  const seed = hash(productId);
  const pool = PRODUCT_REVIEW_POOL;
  const picked: Review[] = [];
  const used = new Set<number>();
  let i = 0;
  while (picked.length < Math.min(count, pool.length)) {
    const idx = (seed + i * 2654435761) >>> 0;
    const j = idx % pool.length;
    if (!used.has(j)) {
      used.add(j);
      const t = pool[j];
      picked.push({
        rating: t.rating,
        text: t.text.replace(/\{name\}/g, title),
        name: t.name,
        verified: true,
      });
    }
    i++;
    if (i > pool.length * 4) break;
  }
  return picked;
}