import Link from "next/link";

export default function Tile({
  children,
  href,
  color = "white", // "sun" | "mint" | "water" | "white" | "pale"
  variant = "city", // "wall" (r-tile + glasyr) | "city" (r-card, utan glasyr)
  className = "",
  style = {},
  ...props
}) {
  const fullClassName = `tile tile--${variant} tile--${color} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={fullClassName} style={style} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <div className={fullClassName} style={style} {...props}>
      {children}
    </div>
  );
}
