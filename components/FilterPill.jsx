import Link from "next/link";

export default function FilterPill({
  label,
  count,
  href,
  active = false,
  className = "",
}) {
  const combinedClass = `filter-pill ${active ? "filter-pill--active" : ""} ${className}`.trim();

  const content = (
    <>
      <span>{label}</span>
      {count !== undefined && count !== null && (
        <span className="filter-pill-count">{count}</span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={combinedClass}
        aria-current={active ? "page" : undefined}
      >
        {content}
      </Link>
    );
  }

  return <span className={combinedClass}>{content}</span>;
}
