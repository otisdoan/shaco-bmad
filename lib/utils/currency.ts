/**
 * Format a number as Vietnamese Dong (VND) currency
 * @param amount - The amount to format
 * @returns Formatted string like "100,000 ₫"
 */
export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);
}

/**
 * Format a number as Vietnamese Dong without currency symbol
 * @param amount - The amount to format
 * @returns Formatted string like "100,000"
 */
export function formatVNDNumber(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount);
}
