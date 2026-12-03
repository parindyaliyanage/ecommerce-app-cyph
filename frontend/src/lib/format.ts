// Whole amounts are shown without decimals ("$120"), as in the design; others keep cents ("$12.50")
export function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

// "August 14, 2023". UTC keeps the server and the browser output identical.
export function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
