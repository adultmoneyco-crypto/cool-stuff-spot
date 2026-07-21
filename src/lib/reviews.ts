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

// Curated per-product reviews, matched by keyword in handle/title.
const BUBBLE_REVIEWS: ReviewTemplate[] = [
  { rating: 5, text: "bought this as a joke for my brother and ended up keeping it for myself lol. blowing bubbles at my desk somehow fixes my whole mood", name: "Ishaan Kapoor" },
  { rating: 5, text: "Quit smoking last year and the hand to mouth habit was the hardest part. This actually helps! Doesn't feel like a gimmick, feels like a real replacement.", name: "Priya Nair" },
  { rating: 5, text: "ok so i took it out on a team call and everyone lost it... three people asked me where to buy 😭 genuinely such a fun little thing to have around", name: "Meera Deshpande" },
  { rating: 5, text: "Feels exactly like a real pack, that's what sold me honestly. The magnetic lid is stupidly satisfying, I keep flipping it open and shut for no reason.", name: "Rohan Verma" },
  { rating: 5, text: "my anxiety brain needs a ritual and this gives me one that doesnt destroy my lungs. step out, blow a few bubbles, come back a bit calmer. does the job", name: "Ananya Banerjee" },
  { rating: 5, text: "Gave one to my boss as a gag gift and now the man takes bubble breaks between meetings. I have created a monster! Worth every rupee.", name: "Karthik Subramanian" },
  { rating: 5, text: "bubbles are actually solid, not the flimsy pop-instantly kind... big fat floaty ones. my cat has fully lost her mind chasing them around the flat 🐱", name: "Sneha Reddy" },
  { rating: 5, text: "Perfect party trick. You pull it out, everyone thinks you're being edgy, then bubbles come out and the whole room just softens up. great icebreaker", name: "Aarav Mantri" },
  { rating: 5, text: "im a chronic pen clicker and this replaced it, my coworkers are thrilled. quiet hands, quiet brain, slightly soapy desk but ill take it", name: "Diya Malhotra" },
  { rating: 5, text: "Bought two thinking one would be a backup. Nope. One for the bag, one for the desk, and I'm already ordering a third because people keep nicking mine!", name: "Vikram Chauhan" },
];

const POPCORN_REVIEWS: ReviewTemplate[] = [
  { rating: 5, text: "no more burnt microwave bags stinking up my whole flat, this thing is genuinely so much better. fresh popcorn in like two minutes flat", name: "Aarav Mantri" },
  { rating: 5, text: "Ordered this mostly for the aesthetic ngl, the red looks great on my counter. Then realised it actually works incredibly well. Win win.", name: "Priya Nair" },
  { rating: 5, text: "one button. thats it. i am not a morning person and even i cant mess this up 😌 love that theres no oil to deal with after", name: "Kavya Rao" },
  { rating: 5, text: "Bought it for movie nights with my partner and now we use it way more than we should. Big bowl of popcorn, zero grease, zero cleanup. Sold.", name: "Meera Deshpande" },
  { rating: 5, text: "was honestly skeptical about the oil free thing but the crunch is real... light and not soggy at all. eating way less junk now cause of this", name: "Sneha Reddy" },
  { rating: 5, text: "My kids think it's magic watching the kernels fly around lol. Genuinely quick too, done before the movie even loads. Great little buy!", name: "Nisha Pillai" },
  { rating: 5, text: "lives on my office desk and my whole team is obsessed. we do a popcorn round every friday now. compact enough that it doesnt take space", name: "Karthik Subramanian" },
  { rating: 5, text: "Gifted one to my mom and she called me twice to say how much she loves it. Easy enough for anyone to use, that's the best part honestly.", name: "Ananya Banerjee" },
  { rating: 5, text: "cleanup is basically nothing which is the whole reason i keep using it. no oily bowl to scrub at midnight, just tip it out and done 🍿", name: "Tanvi Bhat" },
  { rating: 5, text: "Small apartment, small kitchen, and this fits perfectly. Does exactly what it says, fast and mess free. No complaints at all.", name: "Rahul Menon" },
  { rating: 5, text: "i eat popcorn like every single night so cutting out the oil actually matters to me. tastes clean and its ready before i even sit down", name: "Ishaan Kapoor" },
  { rating: 4, text: "Was expecting it to be flimsy for the price but it feels solid. Pops a proper big bowl too, not the sad little handful I expected.", name: "Rohan Verma" },
  { rating: 5, text: "genuinely the fastest snack in my house now. two mins and youve got a mountain of popcorn... my flatmates keep stealing it from my room", name: "Aditya Iyer" },
  { rating: 5, text: "Got tired of paying for those overpriced microwave packs. This paid for itself in a month and tastes way better. Should've bought sooner!", name: "Vikram Chauhan" },
  { rating: 5, text: "one button, no oil, no mess, done in minutes. i dont know what else you want from a popcorn machine honestly. does the job perfectly", name: "Siddharth Ghosh" },
];

const KEYWORD_POOLS: Array<{ keywords: string[]; pool: ReviewTemplate[] }> = [
  { keywords: ["bubble"], pool: BUBBLE_REVIEWS },
  { keywords: ["popcorn"], pool: POPCORN_REVIEWS },
];

function poolFor(handle: string | undefined, title: string): ReviewTemplate[] | null {
  const hay = `${handle ?? ""} ${title}`.toLowerCase();
  for (const { keywords, pool } of KEYWORD_POOLS) {
    if (keywords.some((k) => hay.includes(k))) return pool;
  }
  return null;
}

function hash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Pick `count` reviews deterministically for a given product, substituting title. */
export function reviewsForProduct(
  productId: string,
  title: string,
  count = 6,
  handle?: string,
): Review[] {
  const seed = hash(productId);
  const curated = poolFor(handle, title);
  const pool = curated ?? PRODUCT_REVIEW_POOL;
  const substitute = !curated;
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
        text: substitute ? t.text.replace(/\{name\}/g, title) : t.text,
        name: t.name,
        verified: true,
      });
    }
    i++;
    if (i > pool.length * 4) break;
  }
  return picked;
}