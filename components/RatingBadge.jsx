export default function RatingBadge({
  rating,
  size = "card", // "card" (68x52) | "row" (72x56) | "small" (64x48)
  className = "",
}) {
  if (rating === null || rating === undefined || Number.isNaN(Number(rating))) {
    return null;
  }

  const formatted = Number(rating).toFixed(1).replace(".", ",");
  const sizeClass =
    size === "row"
      ? "rating-badge--row"
      : size === "small"
      ? "rating-badge--small"
      : "rating-badge--card";

  return (
    <span
      role="img"
      aria-label={`Betyg ${formatted} av 5`}
      className={`rating-badge ${sizeClass} ${className}`.trim()}
    >
      {formatted}
    </span>
  );
}
