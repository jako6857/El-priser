export function getPriceColor(value, min, max) {
  if (min === max) return "rgb(85, 236, 32)"; // fallback

  const ratio = (value - min) / (max - min);

  const red = Math.floor(255 * ratio);
  const green = Math.floor(255 * (1 - ratio));

  return `rgb(${red}, ${green}, 0)`;
}