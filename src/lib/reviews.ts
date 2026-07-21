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

const BUBBLE_REVIEWS: Review[] = [
  { rating: 5, text: "bought this as a joke for my brother and ended up keeping it for myself lol. blowing bubbles at my desk somehow fixes my whole mood", name: "Ishaan Kapoor", verified: true },
  { rating: 5, text: "Quit smoking last year and the hand to mouth habit was the hardest part. This actually helps! Doesn't feel like a gimmick, feels like a real replacement.", name: "Neha Iyer", verified: true },
  { rating: 5, text: "ok so i took it out on a team call and everyone lost it... three people asked me where to buy 😭 genuinely such a fun little thing to have around", name: "Dhruv Malhotra", verified: true },
  { rating: 5, text: "Feels exactly like a real pack, that's what sold me honestly. The magnetic lid is stupidly satisfying, I keep flipping it open and shut for no reason.", name: "Riya Sharma", verified: true },
  { rating: 5, text: "my anxiety brain needs a ritual and this gives me one that doesnt destroy my lungs. step out, blow a few bubbles, come back a bit calmer. does the job", name: "Aditya Rao", verified: true },
  { rating: 5, text: "Gave one to my boss as a gag gift and now the man takes bubble breaks between meetings. I have created a monster! Worth every rupee.", name: "Tanvi Joshi", verified: true },
  { rating: 5, text: "bubbles are actually solid, not the flimsy pop-instantly kind... big fat floaty ones. my cat has fully lost her mind chasing them around the flat 🐱", name: "Sanya Gupta", verified: true },
  { rating: 5, text: "Perfect party trick. You pull it out, everyone thinks you're being edgy, then bubbles come out and the whole room just softens up. great icebreaker", name: "Arjun Mehta", verified: true },
  { rating: 5, text: "im a chronic pen clicker and this replaced it, my coworkers are thrilled. quiet hands, quiet brain, slightly soapy desk but ill take it", name: "Kabir Sethi", verified: true },
  { rating: 5, text: "Bought two thinking one would be a backup. Nope. One for the bag, one for the desk, and I'm already ordering a third because people keep nicking mine!", name: "Divya Menon", verified: true },
];

const POPCORN_REVIEWS: Review[] = [
  { rating: 5, text: "no more burnt microwave bags stinking up my whole flat, this thing is genuinely so much better. fresh popcorn in like two minutes flat", name: "Rahul Krishnan", verified: true },
  { rating: 5, text: "Ordered this mostly for the aesthetic ngl, the red looks great on my counter. Then realised it actually works incredibly well. Win win.", name: "Aisha Pillai", verified: true },
  { rating: 5, text: "one button. thats it. i am not a morning person and even i cant mess this up 😌 love that theres no oil to deal with after", name: "Nikhil Bose", verified: true },
  { rating: 5, text: "Bought it for movie nights with my partner and now we use it way more than we should. Big bowl of popcorn, zero grease, zero cleanup. Sold.", name: "Kriti Saxena", verified: true },
  { rating: 5, text: "was honestly skeptical about the oil free thing but the crunch is real... light and not soggy at all. eating way less junk now cause of this", name: "Yash Bhatia", verified: true },
  { rating: 5, text: "My kids think it's magic watching the kernels fly around lol. Genuinely quick too, done before the movie even loads. Great little buy!", name: "Shruti Agarwal", verified: true },
  { rating: 5, text: "lives on my office desk and my whole team is obsessed. we do a popcorn round every friday now. compact enough that it doesnt take space", name: "Devansh Shetty", verified: true },
  { rating: 5, text: "Gifted one to my mom and she called me twice to say how much she loves it. Easy enough for anyone to use, that's the best part honestly.", name: "Pooja Ramesh", verified: true },
  { rating: 5, text: "cleanup is basically nothing which is the whole reason i keep using it. no oily bowl to scrub at midnight, just tip it out and done 🍿", name: "Harsh Vadera", verified: true },
  { rating: 5, text: "Small apartment, small kitchen, and this fits perfectly. Does exactly what it says, fast and mess free. No complaints at all.", name: "Ritika Chandra", verified: true },
  { rating: 5, text: "i eat popcorn like every single night so cutting out the oil actually matters to me. tastes clean and its ready before i even sit down", name: "Manav Arora", verified: true },
  { rating: 5, text: "Was expecting it to be flimsy for the price but it feels solid. Pops a proper big bowl too, not the sad little handful I expected.", name: "Simran Kaur", verified: true },
  { rating: 5, text: "genuinely the fastest snack in my house now. two mins and youve got a mountain of popcorn... my flatmates keep stealing it from my room", name: "Aryan Dutta", verified: true },
  { rating: 5, text: "Got tired of paying for those overpriced microwave packs. This paid for itself in a month and tastes way better. Should've bought sooner!", name: "Lavanya Shah", verified: true },
  { rating: 5, text: "one button, no oil, no mess, done in minutes. i dont know what else you want from a popcorn machine honestly. does the job perfectly", name: "Varun Chopra", verified: true },
];

export function getReviewsForHandle(handle: string): Review[] {
  const h = handle.toLowerCase();
  if (h.includes("bubble")) return BUBBLE_REVIEWS;
  if (h.includes("popcorn")) return POPCORN_REVIEWS;
  return REVIEWS;
}