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

export const REVIEW_STATS = { average: 4.6, count: "2,100+" };