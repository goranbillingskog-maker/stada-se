const COLOR_BG_MAP = {
  sun: "var(--sun)",
  mint: "var(--mint)",
  water: "var(--water)",
  pale: "var(--pale)",
};

export default function FirmLogo({
  company,
  variant = "list", // "list" (80x80, r-tile) | "profile" (88x88, r-card)
  className = "",
  style = {},
}) {
  const { validLogo, fallbackLetter, fallbackColor, name } = company || {};
  const letter = fallbackLetter || (name ? name.trim()[0].toUpperCase() : "S");
  const bg = COLOR_BG_MAP[fallbackColor] || "var(--mint)";
  const isProfile = variant === "profile";
  const pxSize = isProfile ? 88 : 80;

  if (validLogo) {
    return (
      <div
        className={`firm-logo ${isProfile ? "firm-logo--profile" : ""} ${className}`.trim()}
        style={style}
      >
        <img
          src={validLogo}
          alt={`Logotyp för ${name || "företaget"}`}
          width={pxSize}
          height={pxSize}
          className="firm-logo-img"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`firm-logo firm-logo--fallback ${isProfile ? "firm-logo--profile" : ""} ${className}`.trim()}
      style={{ background: bg, ...style }}
      aria-hidden="true"
    >
      {letter}
    </div>
  );
}
