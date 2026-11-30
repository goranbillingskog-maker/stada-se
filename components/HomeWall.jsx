import Link from "next/link";
import { HOMEPAGE_TILES } from "../lib/tilesConfig.js";
import { getCity, getCompaniesByCity } from "../lib/data.js";

export default function HomeWall({ totalCities = 45 }) {
  const tilesData = HOMEPAGE_TILES.map((tileConfig) => {
    const city = getCity(tileConfig.citySlug) || {
      name: tileConfig.citySlug,
      slug: tileConfig.citySlug,
    };
    const companies = getCompaniesByCity(tileConfig.citySlug);
    const rutCount = companies.filter((c) => c.rutAvdrag === "Ja").length;
    const topRated = companies
      .filter((c) => c.rating && c.reviews && c.reviews >= 10)
      .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);

    return {
      ...tileConfig,
      name: city.name,
      slug: city.slug,
      count: companies.length,
      rutCount,
      topRated,
    };
  });

  return (
    <div className="wall-scroll">
      <div className="wall" role="group" aria-label="De 16 orterna med flest städfirmor">
        {tilesData.map((tile) => {
          const isLarge = tile.size === "l";
          const isMedium = tile.size === "m";
          const isSmall = tile.size === "s";

          return (
            <Link
              key={tile.slug}
              href={`/${tile.slug}/`}
              className={`tile tile--wall tile--${tile.color} wall-tile wall-tile--${tile.size}`}
              style={{ gridArea: tile.gridArea }}
            >
              <span className="wall-tile-name">{tile.name}</span>

              {isLarge && tile.topRated.length > 0 && (
                <span className="wall-tile-best">
                  <span className="wall-tile-label">Högst betyg på Google</span>
                  {tile.topRated.slice(0, 3).map((c) => (
                    <span key={c.slug} className="wall-tile-firm">
                      <strong>{c.name}</strong>{" "}
                      {c.rating ? c.rating.toFixed(1).replace(".", ",") : "5,0"} ({c.reviews})
                    </span>
                  ))}
                </span>
              )}

              {isMedium && tile.topRated.length > 0 && (
                <span className="wall-tile-best">
                  <span className="wall-tile-label">Högst betyg</span>
                  <span className="wall-tile-firm">
                    <strong>{tile.topRated[0].name}</strong>{" "}
                    {tile.topRated[0].rating
                      ? tile.topRated[0].rating.toFixed(1).replace(".", ",")
                      : "5,0"}
                  </span>
                </span>
              )}

              <span className="wall-tile-bot">
                <span className="wall-tile-num">{tile.count}</span>
                {isSmall ? (
                  <span className="wall-tile-meta">firmor</span>
                ) : (
                  <span className="wall-tile-meta">
                    firmor, {tile.rutCount} med RUT
                  </span>
                )}
              </span>
            </Link>
          );
        })}

        <Link
          href="/#alla-orter"
          className="tile tile--wall tile--sun wall-tile wall-tile--wide"
          style={{ gridArea: "6 / 3 / 7 / 9" }}
        >
          <span className="wall-wide-title">Alla {totalCities} orter</span>
          <span className="wall-wide-sub">Se hela listan med antal firmor per ort</span>
        </Link>
      </div>

      <style>{`
        .wall-scroll {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }

        .wall {
          display: grid;
          grid-template-columns: repeat(8, minmax(0, 1fr));
          grid-template-rows: repeat(6, minmax(0, 1fr));
          gap: var(--gap);
          padding: var(--gap);
          aspect-ratio: 8 / 6;
          background: var(--grout);
          border-radius: var(--r-hero);
        }

        .wall-tile {
          container-type: inline-size;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-width: 0;
          min-height: 0;
          overflow: hidden;
        }

        .wall-tile-name {
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.05;
          display: block;
        }

        .wall-tile-best {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .wall-tile-label {
          opacity: 0.78;
        }

        .wall-tile-firm {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          display: block;
        }

        .wall-tile-bot {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 6px;
          min-width: 0;
        }

        .wall-tile-num {
          font-weight: 500;
          letter-spacing: -0.05em;
          line-height: 0.85;
        }

        .wall-tile-meta {
          line-height: 1.2;
        }

        /* Stor (Stockholm) */
        .wall-tile--l {
          padding: 22px;
        }
        .wall-tile--l .wall-tile-name {
          font-size: 48px;
          font-size: 13cqw;
        }
        .wall-tile--l .wall-tile-best {
          font-size: 14px;
          font-size: max(13px, 3.6cqw);
          line-height: 1.5;
        }
        .wall-tile--l .wall-tile-num {
          font-size: 96px;
          font-size: 24cqw;
        }
        .wall-tile--l .wall-tile-meta {
          font-size: 16px;
          font-size: max(12px, 4.6cqw);
        }

        /* Mellan */
        .wall-tile--m {
          padding: 16px;
        }
        .wall-tile--m .wall-tile-name {
          font-size: 32px;
          font-size: 13cqw;
        }
        .wall-tile--m .wall-tile-best {
          font-size: 13px;
          font-size: max(12px, 5.4cqw);
          line-height: 1.35;
        }
        .wall-tile--m .wall-tile-num {
          font-size: 64px;
          font-size: 24cqw;
        }
        .wall-tile--m .wall-tile-meta {
          font-size: 13px;
          font-size: max(12px, 5.4cqw);
        }

        /* Liten */
        .wall-tile--s {
          padding: 12px;
        }
        .wall-tile--s .wall-tile-name {
          font-size: 16px;
          font-size: 13.5cqw;
        }
        .wall-tile--s .wall-tile-num {
          font-size: 36px;
          font-size: 30cqw;
        }
        .wall-tile--s .wall-tile-meta {
          font-size: 12px;
          font-size: max(11px, 10cqw);
        }

        /* Bred: Alla 45 orter */
        .wall-tile--wide {
          padding: 16px 22px;
          justify-content: center;
          gap: 4px;
        }
        .wall-wide-title {
          font-size: 34px;
          font-size: clamp(20px, 4.2cqw, 36px);
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.05;
        }
        .wall-wide-sub {
          font-size: 16px;
          font-size: clamp(13px, 2.2cqw, 18px);
          line-height: 1.3;
        }

        @media (max-width: 760px) {
          .wall {
            min-width: 640px;
          }
        }
      `}</style>
    </div>
  );
}
