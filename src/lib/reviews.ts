import {
  MICRO_BRICK_KEYS,
  MICRO_BRICK_REVIEWS,
  microBrickKeyForHandle,
  type MicroBrickKey,
} from "@/lib/microBricks";

export interface Review {
  rating: number;
  text: string;
  name: string;
  verified?: boolean;
}

export type ProductKey =
  | "chill-lights"
  | "binge-engine"
  | "duckeys"
  | "starry-night"
  | MicroBrickKey;

export const PRODUCT_KEYS: { key: ProductKey; label: string }[] = [
  { key: "chill-lights", label: "Bubble Cigs (Chill Pack)" },
  { key: "binge-engine", label: "Binge Engine (Popcorn Maker)" },
  { key: "duckeys", label: "Duckeys Clicker Keychain" },
  { key: "starry-night", label: "Starry Night DIY Diamond Painting" },
  ...MICRO_BRICK_KEYS.map((k) => ({ key: k.key as ProductKey, label: k.label })),
];

/** Map a Shopify handle to the internal product key used for reviews and photos. */
export function productKeyForHandle(handle: string): ProductKey | null {
  const micro = microBrickKeyForHandle(handle);
  if (micro) return micro;
  const h = handle.toLowerCase();
  if (h.includes("bubble") || h.includes("chill")) return "chill-lights";
  if (h.includes("binge") || h.includes("popcorn")) return "binge-engine";
  if (h.includes("duck")) return "duckeys";
  if (h.includes("starry") || h.includes("diamond") || h.includes("painting")) return "starry-night";
  return null;
}


const CHILL_LIGHTS_REVIEWS: Review[] = [
  { rating: 5, text: "bought this as a joke for my brother and ended up keeping it for myself lol. blowing bubbles at my desk somehow fixes my whole mood", name: "Ishaan Kapoor", verified: true },
  { rating: 5, text: "Quit smoking last year and the hand to mouth habit was the hardest part. This actually helps! Doesn't feel like a gimmick, feels like a real replacement.", name: "Neha Iyer", verified: true },
  { rating: 4, text: "ok so i took it out on a team call and everyone lost it... three people asked me where to buy 😭 genuinely such a fun little thing to have around", name: "Dhruv Malhotra", verified: true },
  { rating: 5, text: "Feels exactly like a real pack, that's what sold me honestly. The magnetic lid is stupidly satisfying, I keep flipping it open and shut for no reason.", name: "Riya Sharma", verified: true },
  { rating: 4, text: "my anxiety brain needs a ritual and this gives me one that doesnt destroy my lungs. step out, blow a few bubbles, come back a bit calmer. does the job", name: "Aditya Rao", verified: true },
  { rating: 5, text: "Gave one to my boss as a gag gift and now the man takes bubble breaks between meetings. I have created a monster! Worth every rupee.", name: "Tanvi Joshi", verified: true },
  { rating: 5, text: "bubbles are actually solid, not the flimsy pop-instantly kind... big fat floaty ones. my cat has fully lost her mind chasing them around the flat 🐱", name: "Sanya Gupta", verified: true },
  { rating: 4, text: "Perfect party trick. You pull it out, everyone thinks you're being edgy, then bubbles come out and the whole room just softens up. great icebreaker", name: "Arjun Mehta", verified: true },
  { rating: 4, text: "im a chronic pen clicker and this replaced it, my coworkers are thrilled. quiet hands, quiet brain, slightly soapy desk but ill take it", name: "Kabir Sethi", verified: true },
  { rating: 5, text: "Bought two thinking one would be a backup. Nope. One for the bag, one for the desk, and I'm already ordering a third because people keep nicking mine!", name: "Divya Menon", verified: true },
];

const BINGE_ENGINE_REVIEWS: Review[] = [
  { rating: 5, text: "no more burnt microwave bags stinking up my whole flat, this thing is genuinely so much better. fresh popcorn in like two minutes flat", name: "Rahul Krishnan", verified: true },
  { rating: 4, text: "Ordered this mostly for the aesthetic ngl, the red looks great on my counter. Then realised it actually works incredibly well. Win win.", name: "Aisha Pillai", verified: true },
  { rating: 5, text: "one button. thats it. i am not a morning person and even i cant mess this up 😌 love that theres no oil to deal with after", name: "Nikhil Bose", verified: true },
  { rating: 5, text: "Bought it for movie nights with my partner and now we use it way more than we should. Big bowl of popcorn, zero grease, zero cleanup. Sold.", name: "Kriti Saxena", verified: true },
  { rating: 4, text: "was honestly skeptical about the oil free thing but the crunch is real... light and not soggy at all. eating way less junk now cause of this", name: "Yash Bhatia", verified: true },
  { rating: 5, text: "My kids think it's magic watching the kernels fly around lol. Genuinely quick too, done before the movie even loads. Great little buy!", name: "Shruti Agarwal", verified: true },
  { rating: 5, text: "lives on my office desk and my whole team is obsessed. we do a popcorn round every friday now. compact enough that it doesnt take space", name: "Devansh Shetty", verified: true },
  { rating: 5, text: "Gifted one to my mom and she called me twice to say how much she loves it. Easy enough for anyone to use, that's the best part honestly.", name: "Pooja Ramesh", verified: true },
  { rating: 4, text: "cleanup is basically nothing which is the whole reason i keep using it. no oily bowl to scrub at midnight, just tip it out and done 🍿", name: "Harsh Vadera", verified: true },
  { rating: 5, text: "Small apartment, small kitchen, and this fits perfectly. Does exactly what it says, fast and mess free. No complaints at all.", name: "Ritika Chandra", verified: true },
  { rating: 5, text: "i eat popcorn like every single night so cutting out the oil actually matters to me. tastes clean and its ready before i even sit down", name: "Manav Arora", verified: true },
  { rating: 4, text: "Was expecting it to be flimsy for the price but it feels solid. Pops a proper big bowl too, not the sad little handful I expected.", name: "Simran Kaur", verified: true },
  { rating: 5, text: "genuinely the fastest snack in my house now. two mins and youve got a mountain of popcorn... my flatmates keep stealing it from my room", name: "Aryan Dutta", verified: true },
  { rating: 5, text: "Got tired of paying for those overpriced microwave packs. This paid for itself in a month and tastes way better. Should've bought sooner!", name: "Lavanya Shah", verified: true },
  { rating: 5, text: "one button, no oil, no mess, done in minutes. i dont know what else you want from a popcorn machine honestly. does the job perfectly", name: "Varun Chopra", verified: true },
];

const DUCKEYS_REVIEWS: Review[] = [
  { rating: 5, text: "clipped it on my bag and now three people at work have asked where i got it. its just a little rubber duck but somehow it makes me happy", name: "Anaya Kulkarni", verified: true },
  { rating: 5, text: "Bought it as a joke desk toy and now I genuinely squeeze it during every stressful call. Weirdly calming. Do not judge me.", name: "Rohit Nambiar", verified: true },
  { rating: 4, text: "ngl this little guy has more personality than half my coworkers 😭 sits on my monitor and judges me all day, love him", name: "Sana Qureshi", verified: true },
  { rating: 5, text: "Gifted one to my best friend and she lost it. Ended up ordering two more for other people. Cheap, cute, always a hit.", name: "Meghna Rathi", verified: true },
  { rating: 4, text: "its tiny but the quality is actually solid, doesnt feel like the flimsy stuff you get off those random sites. rubber is nice and squishy", name: "Siddharth Ghosh", verified: true },
  { rating: 5, text: "My desk was so boring before this. Now it's got a tiny duck vibe going and honestly it lifts my mood every time I look at it!", name: "Prisha Tandon", verified: true },
  { rating: 5, text: "impulse bought at 1am and zero regrets... this is exactly the kind of pointless little thing that makes a bad day slightly better", name: "Vivaan Bhandari", verified: true },
  { rating: 5, text: "Clips onto my keys and hasn't come loose once, which surprised me for the price. Everyone who sees it smiles. That's worth it to me.", name: "Ira Fernandes", verified: true },
  { rating: 4, text: "my partner stole mine within a day so i had to order another 🙄 they're weirdly addictive to hold, dont know how else to explain it", name: "Rehan Siddiqui", verified: true },
  { rating: 5, text: "perfect little gift under budget. wrapped it up for a coworkers birthday and it got the biggest laugh of the day. does its job", name: "Nandini Bajaj", verified: true },
  { rating: 4, text: "i keep it on my bag and it survived a full monsoon commute, still looks brand new. good little companion honestly", name: "Kunal Purohit", verified: true },
  { rating: 5, text: "Was expecting something cheap and sad but it's actually really well made. Sits on my desk and I fidget with it constantly now.", name: "Aarohi Sinha", verified: true },
  { rating: 4, text: "bought it purely because it was cute and i had the money to spare, no deeper reason lol. no regrets, it does exactly what i wanted", name: "Tejas Wagh", verified: true },
  { rating: 5, text: "This tiny duck has become my whole personality at the office now. People stop by my desk just to see it. 10/10 would recommend!", name: "Kavya Balan", verified: true },
  { rating: 5, text: "genuinely such a good little stress thing... squeeze it, feel slightly less like screaming, carry on. works better than it should", name: "Om Prakash Naik", verified: true },
  { rating: 4, text: "ordered one, kept it on my desk, and within a week my whole team wanted their own. its a duck. it just works somehow", name: "Bhavya Trivedi", verified: true },
];

const STARRY_NIGHT_REVIEWS: Review[] = [
  { rating: 5, text: "did this on a date night like the listing suggested and honestly it worked, way better than sitting at a restaurant not talking. finished it in one evening", name: "Ananya Deshmukh", verified: true },
  { rating: 5, text: "bought this mostly to fill wall space above my desk and now i actually look forward to doing it after work. so much more relaxing than scrolling", name: "Rohan Pillai", verified: true },
  { rating: 4, text: "was worried it'd look cheap in person but the diamonds are genuinely shiny and the colors match the painting really well. looks great framed up", name: "Meera Nair", verified: true },
  { rating: 5, text: "gifted this to my mom for her birthday and she's already asked for a second one. said it's the first hobby that's actually kept her attention", name: "Aditya Verma", verified: true },
  { rating: 5, text: "did half the canvas, got distracted for two weeks, came back and finished it in one sitting lol. still turned out perfect, no rush required", name: "Sneha Kulkarni", verified: true },
  { rating: 4, text: "the frame being included is such a small thing but it saved me an actual trip to get one made. finished it, hung it, done same night", name: "Farhan Ali", verified: true },
  { rating: 5, text: "genuinely didn't expect to enjoy this as much as i did. put on a show in the background and just zoned out placing gems for an hour 😌", name: "Ritu Chauhan", verified: true },
  { rating: 5, text: "my partner and I traded the pen back and forth all evening, ended up being way more fun than either of us expected honestly. good rainy day plan", name: "Karthik Iyer", verified: true },
  { rating: 4, text: "everything you need is actually in the box which i wasn't expecting tbh. no scrambling to find glue or a tray, just opened it and started", name: "Isha Bhatt", verified: true },
  { rating: 5, text: "small canvas so it doesn't feel like a huge commitment, finished it in one long evening with wine. looks way more expensive than it was", name: "Naveen Reddy", verified: true },
  { rating: 4, text: "bought it as a low key first date idea and it worked perfectly, way less awkward than dinner and you actually have something to talk about while doing it", name: "Anjali Sinha", verified: true },
  { rating: 5, text: "the diamonds catch the light really nicely at night, looks proper sparkly on the wall now not just in the photos. happy with how it turned out", name: "Zoya Khan", verified: true },
];

export const REVIEWS_BY_PRODUCT: Record<ProductKey, Review[]> = {
  ...MICRO_BRICK_REVIEWS,
  "chill-lights": CHILL_LIGHTS_REVIEWS,
  "binge-engine": BINGE_ENGINE_REVIEWS,
  duckeys: DUCKEYS_REVIEWS,
  "starry-night": STARRY_NIGHT_REVIEWS,
};

function average(reviews: Review[]): number {
  const sum = reviews.reduce((t, r) => t + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function statsFor(reviews: Review[]) {
  return { average: average(reviews), count: reviews.length };
}

export function getReviewsForHandle(handle: string): Review[] {
  const key = productKeyForHandle(handle);
  return key ? REVIEWS_BY_PRODUCT[key] : [];
}

/** Reviews pulled across every product, for the homepage. */
export const ALL_REVIEWS: Review[] = [
  ...CHILL_LIGHTS_REVIEWS,
  ...BINGE_ENGINE_REVIEWS,
  ...DUCKEYS_REVIEWS,
  ...STARRY_NIGHT_REVIEWS,
];

export const REVIEW_STATS = statsFor(ALL_REVIEWS);

/** A mixed selection for the homepage grid, taken from all three products. */
export const HOMEPAGE_REVIEWS: Review[] = [
  CHILL_LIGHTS_REVIEWS[1],
  BINGE_ENGINE_REVIEWS[0],
  STARRY_NIGHT_REVIEWS[0],
  CHILL_LIGHTS_REVIEWS[6],
  DUCKEYS_REVIEWS[1],
  DUCKEYS_REVIEWS[7],
  STARRY_NIGHT_REVIEWS[6],
  BINGE_ENGINE_REVIEWS[12],
];

/** Which product each homepage review came from, used to attach the right photo. */
export const HOMEPAGE_REVIEW_KEYS: ProductKey[] = [
  "chill-lights",
  "binge-engine",
  "starry-night",
  "chill-lights",
  "duckeys",
  "duckeys",
  "starry-night",
  "binge-engine",
];