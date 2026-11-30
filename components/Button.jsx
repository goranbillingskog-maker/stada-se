import Link from "next/link";

export default function Button({
  children,
  href,
  variant = "secondary", // "primary" | "secondary" | "sun"
  size = "default",      // "default" (56px) | "sm" (46px)
  type = "button",
  onClick,
  style = {},
  className = "",
  ...props
}) {
  const variantClass =
    variant === "primary"
      ? "btn--primary"
      : variant === "sun"
      ? "btn--sun"
      : "btn--secondary";
  const sizeClass = size === "sm" ? "btn--sm" : "";
  const combinedClass = `btn ${variantClass} ${sizeClass} ${className}`.trim();

  if (href) {
    const isExternal =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a href={href} className={combinedClass} style={style} {...props}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClass} style={style} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClass}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
