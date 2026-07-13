const MAP: Array<[RegExp, string]> = [
  [/duck/i, "🦆"],
  [/arcade|game|joystick|console/i, "🕹️"],
  [/espresso|coffee|cafe|mug/i, "☕"],
  [/tape|cassette|vhs/i, "📼"],
  [/ice|rock|whisk/i, "🧊"],
  [/boom|speaker|sound|audio|music/i, "🔊"],
  [/mystery|surprise|gift|drop/i, "🎁"],
  [/gum|candy|snack|sweet/i, "🍬"],
  [/keyboard|type/i, "⌨️"],
  [/watch|clock|time/i, "⏱️"],
  [/lamp|light|neon/i, "💡"],
  [/camera|photo/i, "📷"],
  [/phone|mobile/i, "📱"],
  [/pen|pencil|desk|note/i, "✏️"],
  [/key|chain/i, "🔑"],
  [/dice|luck/i, "🎲"],
  [/hat|cap|clothe|shirt/i, "🧢"],
  [/bag|tote/i, "🛍️"],
];

const CATEGORY_TAGS: Array<[RegExp, string]> = [
  [/desk|pen|note|paper/i, "Desk"],
  [/toy|game|arcade|dice/i, "Toys"],
  [/kitchen|mug|coffee|espresso/i, "Kitchen"],
  [/bar|whisk|ice|rock|drink/i, "Bar"],
  [/speaker|sound|boom|audio|music/i, "Sound"],
  [/gum|candy|snack|sweet|gummy/i, "Snacks"],
  [/mystery|drop|gift|surprise|fun/i, "Fun"],
];

export function emojiFor(title: string, productType?: string, tags?: string[]): string {
  const hay = [title, productType ?? "", ...(tags ?? [])].join(" ");
  for (const [re, e] of MAP) if (re.test(hay)) return e;
  return "🎁";
}

export function categoryFor(title: string, productType?: string, tags?: string[]): string | null {
  const hay = [title, productType ?? "", ...(tags ?? [])].join(" ");
  for (const [re, tag] of CATEGORY_TAGS) if (re.test(hay)) return tag;
  return null;
}