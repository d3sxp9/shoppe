export default function calculateDiscountedPrice(rawPrice, discountPercent) {
  return rawPrice - rawPrice * ((discountPercent || 0) / 100);
}
