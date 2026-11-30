export default function Pips({ rating = 5, max = 5 }) {
  const num = Number(rating);
  const rounded = Number.isFinite(num) ? Math.round(num) : 0;
  const formattedRating = Number.isFinite(num) ? num.toFixed(1).replace(".", ",") : "5,0";

  return (
    <span
      role="img"
      aria-label={`Betyg ${formattedRating} av ${max}`}
      className="pips"
    >
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={`pip ${i < rounded ? "" : "pip--empty"}`.trim()}
        />
      ))}
    </span>
  );
}
