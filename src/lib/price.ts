export function formatINR(amount: string | number, opts: { decimals?: boolean } = {}) {
  const n = typeof amount === "string" ? parseFloat(amount) : amount;
  if (!isFinite(n)) return "₹0";
  const fmt = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: opts.decimals ? 2 : 0,
    maximumFractionDigits: opts.decimals ? 2 : 0,
  });
  return "₹" + fmt.format(n);
}