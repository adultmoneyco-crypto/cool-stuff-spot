export function formatINR(amount: string | number, opts: { decimals?: boolean } = {}) {
  const n = typeof amount === "string" ? parseFloat(amount) : amount;
  if (!isFinite(n)) return "₹0";
  const s = opts.decimals ? n.toFixed(2) : Math.round(n).toString();
  const [int, dec] = s.split(".");
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return "₹" + (dec ? `${withCommas}.${dec}` : withCommas);
}