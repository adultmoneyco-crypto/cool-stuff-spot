interface Block {
  heading?: string;
  body: string;
}

function parseDescription(desc: string): Block[] {
  const normalized = desc.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];
  // Split on blank lines into blocks.
  const raw = normalized.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const blocks: Block[] = [];
  for (const b of raw) {
    const lines = b.split("\n");
    const first = lines[0].trim();
    // Treat short first line as heading if the block has more lines,
    // OR treat a standalone short line (< 60 chars, no ending punctuation) as its own heading.
    const isHeading = first.length <= 70 && !/[.!?]$/.test(first);
    if (isHeading && lines.length > 1) {
      blocks.push({ heading: first, body: lines.slice(1).join("\n").trim() });
    } else if (isHeading && lines.length === 1) {
      blocks.push({ heading: first, body: "" });
    } else {
      blocks.push({ body: b });
    }
  }
  return blocks;
}

export function ProductDescription({ description }: { description: string }) {
  const blocks = parseDescription(description);
  if (blocks.length === 0) return null;
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold -tracking-[0.3px] mb-3">About this product</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {blocks.map((b, i) => (
          <div
            key={i}
            className="border border-border rounded-xl bg-background shadow-hard-sm p-4 sm:p-5"
          >
            {b.heading && (
              <h3 className="text-[15px] font-bold leading-snug mb-1.5">{b.heading}</h3>
            )}
            {b.body && (
              <p className="text-[14.5px] leading-relaxed text-muted-foreground whitespace-pre-line m-0">
                {b.body}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}