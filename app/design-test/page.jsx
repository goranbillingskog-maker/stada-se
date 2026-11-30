import Logo from "../../components/Logo.jsx";
import Button from "../../components/Button.jsx";
import SearchField from "../../components/SearchField.jsx";
import Tile from "../../components/Tile.jsx";
import RatingBadge from "../../components/RatingBadge.jsx";
import Pips from "../../components/Pips.jsx";
import Tag from "../../components/Tag.jsx";
import FilterPill from "../../components/FilterPill.jsx";
import Breadcrumbs from "../../components/Breadcrumbs.jsx";
import Accordion from "../../components/Accordion.jsx";
import FirmLogo from "../../components/FirmLogo.jsx";
import CompanyCard from "../../components/CompanyCard.jsx";
import { getCompaniesByCity } from "../../lib/data.js";

export const metadata = {
  title: "Designsystem Familj – Provsida",
  robots: { index: false, follow: false },
};

const COLOR_TOKENS = [
  { name: "--ink", hex: "#12322B", dark: true },
  { name: "--ink-2", hex: "#1C4238", dark: true },
  { name: "--paper", hex: "#F4F6F0" },
  { name: "--grout", hex: "#D9E2DA" },
  { name: "--white", hex: "#FFFFFF" },
  { name: "--sun", hex: "#FFD23F" },
  { name: "--mint", hex: "#BFE5D2" },
  { name: "--water", hex: "#B8DDF0" },
  { name: "--pale", hex: "#E6EEE7" },
  { name: "--text-2", hex: "#3E5650", dark: true },
  { name: "--on-dark", hex: "#CFE0D8" },
];

export default function DesignTestPage() {
  const sampleCompanies = getCompaniesByCity("uppsala").slice(0, 2);

  return (
    <div className="container" style={{ paddingTop: "24px", paddingBottom: "104px" }}>
      <Breadcrumbs
        items={[
          { label: "Hem", href: "/" },
          { label: "Designsystem Familj" },
        ]}
      />

      <h1 className="h1-city" style={{ marginBottom: "16px" }}>
        Designsystem Familj
      </h1>
      <p className="lead" style={{ maxWidth: "56ch", margin: "0 0 64px" }}>
        Provsida med färger, typografi (Familjen Grotesk) och samtliga komponenter i Fas 1.
        Sidan har noindex och tas bort före sammanslagning.
      </p>

      {/* Färger */}
      <section style={{ marginBottom: "72px" }}>
        <h2 className="h2-section" style={{ marginBottom: "24px" }}>Färger</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "8px" }}>
          {COLOR_TOKENS.map((t) => (
            <div
              key={t.name}
              style={{
                background: `var(${t.name})`,
                color: t.dark ? "var(--white)" : "var(--ink)",
                borderRadius: "var(--r-tile)",
                padding: "16px",
                minHeight: "96px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: t.name === "--paper" || t.name === "--white" ? "1px solid var(--grout)" : "none",
              }}
            >
              <span style={{ fontWeight: 600, fontSize: "14.5px" }}>{t.name}</span>
              <span style={{ fontSize: "13.5px", opacity: 0.85 }}>{t.hex}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Logo & Knappar */}
      <section style={{ marginBottom: "72px" }}>
        <h2 className="h2-section" style={{ marginBottom: "24px" }}>Logo och knappar</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", marginBottom: "24px" }}>
          <Logo />
          <div style={{ background: "var(--ink)", padding: "12px 20px", borderRadius: "var(--r-tile)" }}>
            <Logo onDark />
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
          <Button variant="primary">Primärknapp</Button>
          <Button variant="secondary">Sekundärknapp</Button>
          <Button variant="sun">Visa städfirmor</Button>
          <Button variant="secondary" size="sm">Ring 070-123 45 67</Button>
        </div>
      </section>

      {/* Sökfält */}
      <section style={{ marginBottom: "72px" }}>
        <h2 className="h2-section" style={{ marginBottom: "24px" }}>Sökfält</h2>
        <SearchField />
      </section>

      {/* Betyg, Pips, Taggar, Filter */}
      <section style={{ marginBottom: "72px" }}>
        <h2 className="h2-section" style={{ marginBottom: "24px" }}>Betyg, taggar och filter</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", marginBottom: "24px" }}>
          <RatingBadge rating={5.0} size="row" />
          <RatingBadge rating={4.9} size="card" />
          <RatingBadge rating={4.8} size="small" />
          <div style={{ background: "var(--sun)", padding: "12px 16px", borderRadius: "var(--r-tile)" }}>
            <Pips rating={4.7} />
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
          <Tag isRut>RUT-avdrag</Tag>
          <Tag>Hemstädning</Tag>
          <Tag>Flyttstädning</Tag>
          <Tag>Fönsterputs</Tag>
        </div>
        <div className="filter-pills">
          <FilterPill label="Alla tjänster" count={34} active href="/uppsala/" />
          <FilterPill label="Hemstädning" count={32} href="/tjanster/hemstadning/uppsala/" />
          <FilterPill label="Flyttstädning" count={30} href="/tjanster/flyttstadning/uppsala/" />
          <FilterPill label="Fönsterputs" count={26} href="/tjanster/fonsterputs/uppsala/" />
        </div>
      </section>

      {/* Stadskakel */}
      <section style={{ marginBottom: "72px" }}>
        <h2 className="h2-section" style={{ marginBottom: "24px" }}>Stadskakel (Tile)</h2>
        <div className="city-grid-4">
          <Tile href="/stockholm/" color="mint">
            <span className="tile-city-name">Stockholm</span>
            <span className="tile-sub">128 firmor</span>
          </Tile>
          <Tile href="/uppsala/" color="water">
            <span className="tile-city-name">Uppsala</span>
            <span className="tile-sub">34 firmor</span>
          </Tile>
          <Tile href="/karlstad/" color="pale">
            <span className="tile-city-name">Karlstad</span>
            <span className="tile-sub">32 firmor</span>
          </Tile>
          <Tile href="/#stader" color="sun">
            <span className="tile-city-name">Alla 45 orter</span>
            <span className="tile-sub">Se hela listan</span>
          </Tile>
        </div>
      </section>

      {/* FirmLogo & Firmakort */}
      <section style={{ marginBottom: "72px" }}>
        <h2 className="h2-section" style={{ marginBottom: "24px" }}>FirmLogo och firmakort</h2>
        <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "24px" }}>
          {sampleCompanies.map((c) => (
            <FirmLogo key={c.slug} company={c} variant="profile" />
          ))}
          <FirmLogo
            company={{ name: "Testfirma AB", fallbackLetter: "T", fallbackColor: "sun", validLogo: null }}
            variant="list"
          />
        </div>
        <div className="firm-grid">
          {sampleCompanies.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      </section>

      {/* Accordion */}
      <section>
        <div className="split-layout">
          <h2 className="h2-split">Vanliga frågor</h2>
          <Accordion
            items={[
              {
                question: "Hur fungerar designsystemet Familj?",
                answer: "En enda svensk grotesk (Familjen Grotesk), mjuka rundade kakel, pillerknappar och gul som enda starka accentfärg.",
              },
              {
                question: "Påverkas SEO:n av redesignen?",
                answer: "Nej. Alla URL:er, metadata, JSON-LD och rubriknivåer bevaras oförändrade.",
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
