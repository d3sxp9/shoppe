export default function formatPrice(value) {
  return value.toFixed(2).split('.').join(',');
}