import type { ProductContent } from "@/lib/productHighlights";
import type { Review } from "@/lib/reviews";

export type MicroBrickKey =
  | "mb-spiderman"
  | "mb-venom"
  | "mb-batman"
  | "mb-spongebob"
  | "mb-luffy"
  | "mb-pikachu"
  | "mb-minion"
  | "mb-goku";

export const MICRO_BRICK_KEYS: { key: MicroBrickKey; label: string; handle: string }[] = [
  { key: "mb-spiderman", label: "Spider-Man | Web Slinger", handle: "spider-man-web-slinger-micro-bricks" },
  { key: "mb-venom", label: "Venom | Symbiote", handle: "venom-symbiote-micro-bricks" },
  { key: "mb-batman", label: "Batman | Night Shift", handle: "batman-night-shift-micro-bricks" },
  { key: "mb-spongebob", label: "SpongeBob | Square Guy", handle: "spongebob-square-guy-micro-bricks" },
  { key: "mb-luffy", label: "Luffy | Straw Hat", handle: "luffy-straw-hat-micro-bricks" },
  { key: "mb-pikachu", label: "Pikachu | Pocket Volt", handle: "pikachu-pocket-volt-micro-bricks" },
  { key: "mb-minion", label: "Minion | Goggle Guy", handle: "minion-goggle-guy-micro-bricks" },
  { key: "mb-goku", label: "Goku | Orange Gi", handle: "goku-orange-gi-micro-bricks" },
];

export const MICRO_BRICK_HANDLES = MICRO_BRICK_KEYS.map((k) => k.handle);

export function microBrickKeyForHandle(handle: string): MicroBrickKey | null {
  return MICRO_BRICK_KEYS.find((k) => k.handle === handle)?.key ?? null;
}

/** Fixed price block used across the whole Micro Bricks collection. */
export const MICRO_BRICK_PRICE = { price: 549, compareAt: 799, savePct: 31 };

/**
 * Bundle discount tiers for the DIY Bricks collection.
 * Display only. The real discount is applied by the Kite rule at Shopify
 * checkout, so update these numbers whenever the Kite rule changes.
 */
export const DIY_BRICK_TIERS: ReadonlyArray<{ qty: number; pct: number }> = [
  { qty: 2, pct: 10 },
  { qty: 3, pct: 15 },
];

export const MICRO_BRICK_CONTENT: Record<MicroBrickKey, ProductContent> = {
  "mb-spiderman": {
    tagline: "185 to 275 micro bricks. Stands 8 to 10.5 cm. About 90 minutes with your phone face down.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to 8 to 10.5 cm tall" },
      { icon: "blocks", label: "185 to 275 micro bricks in the box" },
      { icon: "gem", label: "4mm x 5mm diamond particle bricks" },
      { icon: "bookopen", label: "Illustrated step by step instructions" },
      { icon: "shield", label: "Non toxic ABS, spare pieces included" },
      { icon: "monitor", label: "Fits on a monitor stand, not a shelf" },
    ],
    why: [
      "Ninety minutes where your phone stays face down on the desk.",
      "Small enough that nobody asks where you plan to put it.",
      "Snaps tight and survives being knocked over by a laptop cable.",
    ],
    specs: [
      { label: "Assembled size", value: "80 to 105 mm tall (8 to 10.5 cm)" },
      { label: "Brick size", value: "4mm x 5mm diamond micro particles" },
      { label: "Piece count", value: "185 to 275, varies by pose" },
      { label: "Build time", value: "Roughly 90 minutes" },
      { label: "Material", value: "Non toxic ABS, high durability" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, intermediate" },
      { label: "Best for", value: "Desk setups, gifting, screen free evenings" },
    ],
    longDescription: [
      "You finally have adult money, which means nobody gets to tell you that spending a Tuesday night assembling a tiny plastic Spider-Man is a waste of an evening. It is roughly 200 bricks, one folded instruction sheet, and about ninety minutes where your phone stays face down on the desk.",
      "The bricks are 4mm x 5mm, which is roughly the size of a grain of rice. That is the whole reason this reads as a rendered sprite rather than a chunky kids toy. At that scale the mask holds a real curve and the web lines actually land instead of turning into a blur of red squares.",
      "Finished, he stands 8 to 10.5 cm depending on how you pose the arms. That is monitor stand height. It sits next to your mug without a territorial dispute, and it is tall enough to be noticed by everyone who walks past your desk.",
      "Rated 14 and up, and that rating is doing real work. This is not a fifteen minute build. Put something on in the background and give it a proper evening. Warning: you will finish this one and immediately start looking at which one to build next. That is not our fault.",
    ],
  },
  "mb-venom": {
    tagline: "185 to 275 micro bricks. Stands 8 to 10.5 cm. The one everyone picks up without asking.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to 8 to 10.5 cm tall" },
      { icon: "blocks", label: "185 to 275 micro bricks in the box" },
      { icon: "gem", label: "4mm x 5mm diamond particle bricks" },
      { icon: "palette", label: "Black and white, the good colourway" },
      { icon: "shield", label: "Non toxic ABS, spare pieces included" },
      { icon: "hand", label: "Holds up to being handled constantly" },
    ],
    why: [
      "Photographs better than anything else on the shelf.",
      "Every single visitor picks it up. Every single time.",
      "Two hours where you physically cannot hold your phone.",
    ],
    specs: [
      { label: "Assembled size", value: "80 to 105 mm tall (8 to 10.5 cm)" },
      { label: "Brick size", value: "4mm x 5mm diamond micro particles" },
      { label: "Piece count", value: "185 to 275, varies by pose" },
      { label: "Build time", value: "Roughly 90 to 120 minutes" },
      { label: "Material", value: "Non toxic ABS, high durability" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, intermediate" },
      { label: "Best for", value: "Desk decor with an edge, villain people" },
    ],
    longDescription: [
      "You finally have adult money, which means you are allowed to pick the villain. Big teeth, long tongue, permanently furious white eyes, built out of about 200 bricks the size of sesame seeds.",
      "Venom is the one that gets picked up off your desk by every single visitor without asking, then held at arm's length while they say something about how the black one always looks cooler. They are correct and you already knew that.",
      "Solid black with white detailing is the most photogenic combination in this range, and the 4mm x 5mm particles let the sculpt hold real shape in the jaw and shoulders instead of going full Minecraft. The teeth are the fiddly bit and also the best bit.",
      "Assembled he sits at 8 to 10.5 cm. Big enough to have presence on a shelf, small enough that nobody in your house asks where you plan to put it. ABS bricks, tight tolerance, no glue needed, which matters because this one gets handled a lot.",
      "Comes flat in a box. Leaves as a small angry man. We are not responsible for the noise you make while assembling him.",
    ],
  },
  "mb-batman": {
    tagline: "185 to 275 micro bricks. Stands 8 to 10.5 cm. A rich adult who buys things nobody asked him to buy.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to 8 to 10.5 cm tall" },
      { icon: "blocks", label: "185 to 275 micro bricks in the box" },
      { icon: "gem", label: "4mm x 5mm diamond particle bricks" },
      { icon: "palette", label: "Black, grey and one stripe of yellow" },
      { icon: "shield", label: "Non toxic ABS, spare pieces included" },
      { icon: "monitor", label: "Will not fight your desk colour scheme" },
    ],
    why: [
      "The cowl is the hardest section and the most satisfying to finish.",
      "Monochrome, so it suits a setup you have already colour matched.",
      "A gift under 600 that does not look like a gift under 600.",
    ],
    specs: [
      { label: "Assembled size", value: "80 to 105 mm tall (8 to 10.5 cm)" },
      { label: "Brick size", value: "4mm x 5mm diamond micro particles" },
      { label: "Piece count", value: "185 to 275, varies by pose" },
      { label: "Build time", value: "Roughly 90 minutes" },
      { label: "Material", value: "Non toxic ABS, high durability" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, intermediate" },
      { label: "Best for", value: "Your own desk, birthdays, cabin decor" },
    ],
    longDescription: [
      "You finally have adult money, which makes Batman the single most relatable figure we stock. No powers. No radiation accident. Just a guy with a large amount of disposable income and some very specific opinions about what he spends it on.",
      "Black cowl, grey suit, one stripe of yellow, about 200 micro bricks and one instruction sheet. The cowl and the ears are the hardest part of the build, and they are the reason 4mm x 5mm bricks matter here more than anywhere else in the range. At a coarser scale the silhouette just turns into a lump.",
      "He finishes at 8 to 10.5 cm. Monitor stand, bookshelf, cabin divider, top of the speaker, pick one. The palette is restrained enough that it will not argue with whatever you have already put on your desk.",
      "185 to 275 pieces, rated 14 and up. It is the good kind of difficult, not the kind that makes you put it back in the box. He is not the desk toy we deserve. He is the one that fits next to the keyboard.",
    ],
  },
  "mb-spongebob": {
    tagline: "Roughly 250 micro bricks. Stands about 7 to 9 cm. Optimism in cube form.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to roughly 7 to 9 cm tall" },
      { icon: "blocks", label: "Around 250 small particle bricks" },
      { icon: "grid", label: "Flat sides mean a faster middle section" },
      { icon: "palette", label: "Bright yellow that stays bright" },
      { icon: "brain", label: "Good first build if you are new to this" },
      { icon: "eye", label: "Recognised by everyone in half a second" },
    ],
    why: [
      "The most photogenic thing you will put on a desk this year.",
      "Cube geometry builds quicker than the superhero kits.",
      "Zero explanation required when someone asks what it is.",
    ],
    specs: [
      { label: "Assembled size", value: "Approximately 70 to 90 mm tall (7 to 9 cm)" },
      { label: "Brick size", value: "Ultra miniature, approximately 4mm x 5mm" },
      { label: "Piece count", value: "Roughly 250" },
      { label: "Build time", value: "Roughly 60 to 75 minutes" },
      { label: "Material", value: "ABS, high gloss finish" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, beginner friendly" },
      { label: "Best for", value: "A grim desk, first time builders, gifting" },
    ],
    longDescription: [
      "You finally have adult money, which means you can buy SpongeBob purely because he made you laugh and you do not owe anyone a longer explanation than that.",
      "A square, aggressively cheerful build in yellow, white and brown. Roughly 250 tiny bricks, put together over one evening. Flat planes, high contrast eyes, zero subtlety. It looks good under a desk lamp and it knows it.",
      "The cube shape is genuinely useful if this is your first micro brick kit. Flat sides mean the middle of the build goes much faster than it does on the superhero figures, so you get the satisfying part sooner and are less likely to abandon it half done.",
      "He finishes at roughly 7 to 9 cm, which is monitor stand, bookshelf edge or top of the filing cabinet territory. ABS holds its colour instead of going chalky after six months next to a window.",
      "Put it on the desk facing your monitor so something in the room is happy about Monday. Ight, imma head out. Add it to the cart first though.",
    ],
  },
  "mb-luffy": {
    tagline: "195 to 265 micro bricks. Stands 8.5 to 11 cm. The tallest one in the drop.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to 8.5 to 11 cm, tallest in the range" },
      { icon: "blocks", label: "195 to 265 micro bricks in the box" },
      { icon: "gem", label: "4mm x 5mm diamond particle bricks" },
      { icon: "sparkles", label: "The curved hat brim is the best section" },
      { icon: "leaf", label: "Eco friendly ABS, spare pieces included" },
      { icon: "eye", label: "Instantly readable to the right person" },
    ],
    why: [
      "A noticeable step up in height from the rest of the shelf.",
      "Building a curved brim out of square bricks is properly satisfying.",
      "One full evening with the show on in the background.",
    ],
    specs: [
      { label: "Assembled size", value: "85 to 110 mm tall (8.5 to 11 cm)" },
      { label: "Brick size", value: "4mm x 5mm diamond micro particles" },
      { label: "Piece count", value: "195 to 265" },
      { label: "Build time", value: "Roughly 90 to 120 minutes" },
      { label: "Material", value: "Eco friendly ABS, high durability" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, intermediate" },
      { label: "Best for", value: "Anime shelves, gifting, long build sessions" },
    ],
    longDescription: [
      "You finally have adult money, which is a good thing, because you have now spent well over a thousand hours on One Piece and you are still nowhere near the end.",
      "Red vest, blue shorts, straw hat, 195 to 265 micro bricks. Luffy is the tallest figure in this drop at up to 11 cm, which is a noticeable step up from everything else on the shelf and the reason he tends to end up in front.",
      "The hat is the whole build. Getting a curved brim out of 4mm x 5mm rectangular bricks is the interesting engineering problem here, and it is very satisfying when the last piece goes in and the shape finally reads. Everything before that is scaffolding for that moment.",
      "Nobody outside the fandom will ask what it is. Everybody inside it will, immediately and loudly. Build him, put him on the desk, and let him silently judge how far behind you are on the current arc.",
      "The One Piece is real and it is currently sitting in a small box waiting for you to assemble it.",
    ],
  },
  "mb-pikachu": {
    tagline: "200 to 245 nano bricks. Stands 7 to 10 cm. The most detailed sculpt in the range.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to 7 to 10 cm tall" },
      { icon: "blocks", label: "200 to 245 nano bricks in the box" },
      { icon: "gem", label: "Finer 0.5 cm bricks for cleaner curves" },
      { icon: "sparkles", label: "High gloss ABS that catches light" },
      { icon: "zap", label: "Most detailed sculpt in the collection" },
      { icon: "eye", label: "Zero explanation required, ever" },
    ],
    why: [
      "The finer nano bricks mean the cheeks and ears curve instead of stepping.",
      "Glossier finish than the rest of the drop, which shows under a lamp.",
      "There is no adult in India who does not know what it is.",
    ],
    specs: [
      { label: "Assembled size", value: "70 to 100 mm tall (7 to 10 cm)" },
      { label: "Brick size", value: "0.5 cm nano scale, finer than the rest" },
      { label: "Piece count", value: "200 to 245" },
      { label: "Build time", value: "Roughly 90 minutes" },
      { label: "Material", value: "High gloss ABS" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, fine motor work" },
      { label: "Best for", value: "Gaming setups, nostalgia gifts, collectors" },
    ],
    longDescription: [
      "You finally have adult money, which means you can buy Pikachu at twenty seven instead of asking your mother for him at nine. Full circle.",
      "This is the nano brick version, 200 to 245 pieces at 0.5 cm each. That is finer than everything else in this collection, and it is the reason the cheeks and ears actually curve instead of stepping down in visible squares. It is the most detailed sculpt in the range by a clear margin.",
      "The ABS here is glossier than the rest of the drop too, which does a lot of work on a bright yellow build sitting under a desk lamp. Assembled he stands 7 to 10 cm, so he clears a monitor stand comfortably.",
      "It is the surprised expression you have posted in a group chat at least eleven times this year, now in physical form and roughly 9 cm tall.",
      "One practical note. Nano bricks are small. Build it on a tray, not on a carpet. Learn from those who came before you.",
    ],
  },
  "mb-minion": {
    tagline: "200 to 400 micro bricks. Stands 6 to 8 cm. Most bricks, least figure.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to 6 to 8 cm, smallest in the range" },
      { icon: "blocks", label: "200 to 400 bricks, highest density here" },
      { icon: "glasses", label: "Silver goggles are the fun part" },
      { icon: "monitor", label: "Fits literally anywhere on a desk" },
      { icon: "palette", label: "High contrast yellow, denim and silver" },
      { icon: "gift", label: "Lands with absolutely everyone" },
    ],
    why: [
      "More pieces packed into less figure than anything else we stock.",
      "Smallest footprint in the drop, so it fits the gap by the router.",
      "Reads instantly from across a room.",
    ],
    specs: [
      { label: "Assembled size", value: "60 to 80 mm tall (6 to 8 cm)" },
      { label: "Brick size", value: "Nano style, approximately 4mm x 5mm" },
      { label: "Piece count", value: "200 to 400, highest in the range" },
      { label: "Build time", value: "Roughly 60 to 90 minutes" },
      { label: "Material", value: "High quality ABS" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+" },
      { label: "Best for", value: "Tight desk space, gifting to anyone at all" },
    ],
    longDescription: [
      "You finally have adult money, which means you are one purchase away from becoming your own uncle.",
      "Denim overalls, silver goggles, three tufts of black hair, and 200 to 400 micro bricks. That is the highest piece density in this entire collection packed into the smallest figure, which means it takes noticeably longer than its size suggests. Do not let the 6 to 8 cm fool you.",
      "The goggles are the fun part. Silver rims, clean circular geometry built out of square bricks, fiddly in the best possible way. The rest of the build is fast, the goggles are where you slow down and start enjoying yourself.",
      "At 6 to 8 cm this has the smallest footprint of anything we sell. Monitor stand, laptop shelf, that awkward gap next to the router. It goes anywhere.",
      "Put it on the desk. Send a photo to the family group with the good morning text. Complete the transformation. Banana. That is the whole product description, the rest of this was for SEO.",
    ],
  },
  "mb-goku": {
    tagline: "Roughly 230 micro bricks. Stands about 8 to 10 cm. The hair is the boss fight.",
    fixedPrice: MICRO_BRICK_PRICE,
    highlights: [
      { icon: "ruler", label: "Assembles to roughly 8 to 10 cm tall" },
      { icon: "blocks", label: "Around 230 interlocking micro bricks" },
      { icon: "zap", label: "Spiked hair section is the main event" },
      { icon: "palette", label: "Loudest colourway in the collection" },
      { icon: "shield", label: "Premium ABS with tight clutch" },
      { icon: "grid", label: "Lines up with the rest of the range" },
    ],
    why: [
      "The hair alone takes longer than the arms and legs combined.",
      "Orange and blue at full saturation, not trying to blend in.",
      "Survives being picked up by people who will absolutely pick it up.",
    ],
    specs: [
      { label: "Assembled size", value: "Approximately 80 to 100 mm tall (8 to 10 cm)" },
      { label: "Brick size", value: "Interlocking micro, approximately 4mm x 5mm" },
      { label: "Piece count", value: "Roughly 230" },
      { label: "Build time", value: "Roughly 90 to 120 minutes" },
      { label: "Material", value: "Premium durable interlocking ABS" },
      { label: "In the box", value: "Loose bricks, instruction sheet, spares" },
      { label: "Skill level", value: "Ages 14+, intermediate" },
      { label: "Best for", value: "Anime shelves, gym friends, serious builds" },
    ],
    longDescription: [
      "You finally have adult money, which means you can finally afford the thing you used to watch on a shared TV between 6 and 6:30.",
      "Orange gi, blue belt, spiky black hair that took the designers more bricks than the entire torso. Roughly 230 micro bricks and one evening. Fair warning, the hair alone will take you longer than the legs and the arms combined, which is extremely on brand for the source material.",
      "Those spikes are built out of stepped micro bricks, and it is the single most satisfying section in the whole collection. It is also the reason this one is not a beginner build. Charge your patience for four episodes and then start.",
      "Orange and blue at full saturation. It does not blend into a desk and it is not trying to. Assembled it stands roughly 8 to 10 cm, which is standard shelf scale and lines up neatly next to the rest of the range if you are collecting.",
      "Assembly time is not over 9000. It is closer to 90 minutes. Still worth it.",
    ],
  },
};

export const MICRO_BRICK_REVIEWS: Record<MicroBrickKey, Review[]> = {
  "mb-spiderman": [
    { rating: 5, text: "took me 2 hrs but honestly worth it", name: "Aarav Menon", verified: true },
    { rating: 4, text: "bricks r tiny. use a tray, trust me", name: "Sana Qureshi", verified: true },
    { rating: 5, text: "gifted to my bf, he lost his mind lol", name: "Rohan Dixit", verified: true },
    { rating: 5, text: "way better than i expected for 549", name: "Meher Kapoor", verified: true },
    { rating: 4, text: "instructions clear enough, no bits missing", name: "Tanmay Joshi", verified: true },
  ],
  "mb-venom": [
    { rating: 5, text: "black one looks so much better irl", name: "Kabir Sethi", verified: true },
    { rating: 5, text: "tongue detail is actually mad", name: "Ishita Raman", verified: true },
    { rating: 4, text: "everyone at work picks it up daily", name: "Dev Patel", verified: true },
    { rating: 5, text: "hard build ngl but so satisfying", name: "Nandini Rao", verified: true },
  ],
  "mb-batman": [
    { rating: 4, text: "cowl took me forever. worth it tho", name: "Arjun Bhatt", verified: true },
    { rating: 5, text: "sits on my monitor. no notes", name: "Priya Nair", verified: true },
    { rating: 5, text: "solid, doesnt fall apart when u move it", name: "Siddharth Jain", verified: true },
    { rating: 5, text: "bought 2, one for my brother", name: "Ananya Ghosh", verified: true },
    { rating: 4, text: "smaller than i thought, looks premium", name: "Vikram Reddy", verified: true },
  ],
  "mb-spongebob": [
    { rating: 5, text: "yellow boy makes my desk happy", name: "Riya Malhotra", verified: true },
    { rating: 5, text: "easiest one to build, done in an hour", name: "Aditya Kulkarni", verified: true },
    { rating: 4, text: "colour is proper bright, not cheap", name: "Zoya Ahmed", verified: true },
    { rating: 5, text: "flatmate stole it. buying another", name: "Karthik Iyer", verified: true },
  ],
  "mb-luffy": [
    { rating: 5, text: "hat took longest but came out clean", name: "Neel Bhardwaj", verified: true },
    { rating: 5, text: "tallest one i own, looks great", name: "Aisha Farooqui", verified: true },
    { rating: 5, text: "every one piece fan needs this fr", name: "Rahul Verma", verified: true },
    { rating: 4, text: "packaging fine, nothing broken", name: "Simran Gill", verified: true },
  ],
  "mb-pikachu": [
    { rating: 5, text: "glossy finish is really nice actually", name: "Manav Chawla", verified: true },
    { rating: 4, text: "bricks r super small, tweezers helped", name: "Trisha Pillai", verified: true },
    { rating: 5, text: "peak nostalgia, 10 yr old me is happy", name: "Yash Deshmukh", verified: true },
    { rating: 5, text: "took 90 mins, good sunday activity", name: "Kavya Suresh", verified: true },
    { rating: 5, text: "cheeks came out perfect somehow", name: "Imran Shaikh", verified: true },
  ],
  "mb-minion": [
    { rating: 5, text: "so many pieces for such a small guy", name: "Harsh Vadera", verified: true },
    { rating: 4, text: "goggles were fiddly but fun", name: "Diya Krishnan", verified: true },
    { rating: 5, text: "sent pic to family grp, mom loved it", name: "Rehan Mirza", verified: true },
    { rating: 5, text: "fits anywhere, tiny and cute", name: "Pooja Sundaram", verified: true },
  ],
  "mb-goku": [
    { rating: 5, text: "the hair. thats the whole review", name: "Aryan Sood", verified: true },
    { rating: 5, text: "took 2 evenings, no regrets", name: "Nikita Balan", verified: true },
    { rating: 4, text: "orange is properly bright, looks class", name: "Farhan Ali", verified: true },
    { rating: 5, text: "childhood unlocked ngl", name: "Shreya Mathur", verified: true },
    { rating: 5, text: "sturdy, doesnt come apart easy", name: "Gaurav Tandon", verified: true },
  ],
};
