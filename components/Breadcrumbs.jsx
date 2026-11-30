import Link from "next/link";

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav className="crumbs" aria-label="Brödsmula">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={index}>
            {item.href && !isLast ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              <span>{item.label}</span>
            )}
            {!isLast && (
              <span aria-hidden="true" style={{ margin: "0 8px" }}>
                ›
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
