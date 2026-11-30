import Link from "next/link";

export default function Logo({ onDark = false }) {
  const firstTileFill = onDark ? "var(--white)" : "var(--ink)";

  return (
    <Link
      href="/"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontSize: "25px",
        fontWeight: 650,
        lineHeight: 1,
        letterSpacing: "-0.03em",
        color: onDark ? "var(--white)" : "var(--ink)",
      }}
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        aria-hidden="true"
        style={{ flex: "none", display: "block" }}
      >
        <rect x="1" y="1" width="13" height="13" rx="4.5" fill={firstTileFill} />
        <rect x="16" y="1" width="13" height="13" rx="4.5" fill="var(--water)" />
        <rect x="1" y="16" width="13" height="13" rx="4.5" fill="var(--mint)" />
        <rect x="16" y="16" width="13" height="13" rx="4.5" fill="var(--sun)" />
      </svg>
      <span>Städtorget</span>
    </Link>
  );
}
