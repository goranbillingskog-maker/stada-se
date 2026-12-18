import Link from "next/link";
import Logo from "./Logo.jsx";
import { SERVICES } from "../lib/services.js";

const FEATURED_CITIES = [
  { name: "Stockholm", slug: "stockholm" },
  { name: "Göteborg", slug: "goteborg" },
  { name: "Malmö", slug: "malmo" },
  { name: "Uppsala", slug: "uppsala" },
  { name: "Linköping", slug: "linkoping" },
  { name: "Västerås", slug: "vasteras" },
  { name: "Örebro", slug: "orebro" },
  { name: "Helsingborg", slug: "helsingborg" },
];

export default function Footer() {
  return (
    <footer
      className="on-dark"
      style={{
        background: "var(--ink)",
        color: "var(--on-dark)",
        fontSize: "15px",
        padding: "72px 0 40px",
      }}
    >
      <div className="container">
        <div className="foot-grid">
          <div>
            <div style={{ marginBottom: "18px" }}>
              <Logo onDark={true} />
            </div>
            <p
              style={{
                margin: 0,
                maxWidth: "38ch",
                fontSize: "15px",
                lineHeight: 1.6,
                color: "var(--on-dark)",
              }}
            >
              Sveriges katalog över städfirmor. Vi samlar omdömen, tjänster och
              kontaktuppgifter så att du hittar rätt städhjälp där du bor.
            </p>
            <div
              style={{
                marginTop: "20px",
                display: "flex",
                flexWrap: "wrap",
                gap: "18px",
                fontSize: "15px",
              }}
            >
              <Link href="/om-oss/">Om oss</Link>
              <Link href="/sa-fungerar-stadtorget/">Så fungerar Städtorget</Link>
            </div>
          </div>

          <div>
            <h3
              style={{
                margin: "0 0 14px",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--white)",
              }}
            >
              Tjänster
            </h3>
            <ul className="foot-list">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/tjanster/${s.slug}/`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              style={{
                margin: "0 0 14px",
                fontSize: "16px",
                fontWeight: 600,
                color: "var(--white)",
              }}
            >
              Städer
            </h3>
            <ul className="foot-cities">
              {FEATURED_CITIES.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`}>{c.name}</Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#stader"
                  style={{
                    fontWeight: 600,
                    color: "var(--sun)",
                  }}
                >
                  Alla 45 orter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            marginTop: "56px",
            paddingTop: "24px",
            borderTop: "1px solid var(--ink-2)",
          }}
        >
          <p
            style={{
              margin: 0,
              maxWidth: "90ch",
              fontSize: "13.5px",
              lineHeight: 1.55,
              color: "var(--on-dark)",
            }}
          >
            © 2026 Städtorget. Uppgifterna kommer från offentliga källor och
            företagens egna webbplatser och kan innehålla fel. Städtorget är en
            oberoende katalog och har inget samröre med de listade företagen.
          </p>
        </div>
      </div>

      <style>{`
        .foot-grid {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 3fr) minmax(0, 4fr);
          gap: 48px;
        }
        .foot-list {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .foot-cities {
          margin: 0;
          padding: 0;
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px 24px;
        }
        .foot-grid a:hover {
          color: var(--white);
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        @media (max-width: 760px) {
          .foot-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 36px;
          }
        }
      `}</style>
    </footer>
  );
}
