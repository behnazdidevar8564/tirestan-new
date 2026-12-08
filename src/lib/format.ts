export function formatPrice(value: number) {
  return value.toLocaleString("en-US");
}

export function formatRating(value: number) {
  return value.toLocaleString("fa-IR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
