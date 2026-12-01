import Link from "next/link";
import { getCities } from "../lib/data.js";
import Tile from "../components/Tile.jsx";

const CITY_COLORS = ["mint", "water", "white", "pale"];

export default function NotFound() {
  const topCities = getCities()
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return (
    <section className="container" style={{ paddingTop: "48px", paddingBottom: "104px" }}>
      <div style={{ maxWidth: "680px", marginBottom: "56px" }}>
        <span
          style={{
            display: "block",
            fontSize: "clamp(120px, 18vw, 200px)",
            fontWeight: 500,
            letterSpacing: "-0.06em",
            lineHeight: 0.85,
            color: "var(--ink)",
            marginBottom: "20px",
          }}
        >
          404
        </span>
        <h1 className="h2-section" style={{ marginBottom: "16px" }}>
          Sidan hittades inte
        </h1>
        <p className="lead" style={{ margin: 0 }}>
          Sidan du letar efter finns inte eller har flyttats. Gå till{" "}
          <Link
            href="/"
            style={{
              textDecoration: "underline",
              textUnderlineOffset: "4px",
              fontWeight: 600,
              color: "var(--ink)",
            }}
          >
            startsidan
          </Link>{" "}
          eller välj en stad nedan:
        </p>
      </div>

      <h2 className="h2-filter" style={{ marginBottom: "20px" }}>
        Populära städer
      </h2>
      <div className="city-grid-4">
        {topCities.map((c, i) => (
          <Tile
            key={c.slug}
            href={`/${c.slug}/`}
            color={CITY_COLORS[i % CITY_COLORS.length]}
            variant="city"
          >
            <span className="tile-city-name">{c.name}</span>
            <span className="tile-sub">{c.count} firmor</span>
          </Tile>
        ))}
      </div>
    </section>
  );
}
