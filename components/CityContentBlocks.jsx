import Link from "next/link";
import Accordion from "./Accordion.jsx";
import FilterPill from "./FilterPill.jsx";

export function CityPriceSection({
  cityName,
  prep = "i",
  prices,
  heading,
  columns,
  note,
  badge = "Ungefärliga priser",
}) {
  if (!prices || prices.length === 0) return null;
  const titleText = heading || `Vad kostar städfirma ${prep} ${cityName}?`;
  return (
    <div style={{ marginTop: "72px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "12px", marginBottom: "20px" }}>
        <h2 className="h2-filter">{titleText}</h2>
        <span style={{ fontSize: "14.5px", color: "var(--text-2)" }}>
          {badge}
        </span>
      </div>
      {columns && columns.length === 3 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)",
            gap: "16px",
            padding: "0 24px 8px",
            fontSize: "13.5px",
            fontWeight: 600,
            color: "var(--text-2)",
          }}
        >
          <span>{columns[0]}</span>
          <span>{columns[1]}</span>
          <span>{columns[2]}</span>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
        {prices.map((row, idx) => (
          <div
            key={idx}
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)",
              gap: "16px",
              alignItems: "center",
              background: "var(--white)",
              borderRadius: "var(--r-tile)",
              padding: "18px 24px",
            }}
          >
            <span style={{ fontWeight: 600 }}>{row.service}</span>
            <span style={{ color: "var(--text-2)", fontSize: "15.5px" }}>
              {row.beforeRut ?? row.col2}
            </span>
            <span style={{ fontWeight: 600 }}>{row.afterRut ?? row.col3}</span>
          </div>
        ))}
      </div>
      {note && (
        <p style={{ margin: "14px 0 0", fontSize: "14.5px", color: "var(--text-2)", fontStyle: "italic" }}>
          {note}
        </p>
      )}
    </div>
  );
}

export function ServiceChecklistSection({ title, items = [] }) {
  if (!items || items.length === 0) return null;
  return (
    <div
      style={{
        marginTop: "56px",
        background: "var(--white)",
        borderRadius: "var(--r-card)",
        padding: "28px 32px",
      }}
    >
      {title && (
        <h2 className="h2-filter" style={{ marginBottom: "16px" }}>
          {title}
        </h2>
      )}
      <ul
        style={{
          margin: 0,
          paddingLeft: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          fontSize: "16px",
          lineHeight: 1.55,
          color: "var(--ink)",
        }}
      >
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function CityRutBox({ title, text }) {
  if (!text) return null;
  return (
    <div
      style={{
        marginTop: "56px",
        background: "var(--sun)",
        borderRadius: "var(--r-card)",
        padding: "28px 32px",
        color: "var(--ink)",
      }}
    >
      {title && (
        <h2 className="h2-filter" style={{ marginBottom: "12px" }}>
          {title}
        </h2>
      )}
      <p style={{ margin: 0, maxWidth: "65ch", lineHeight: 1.55 }}>{text}</p>
    </div>
  );
}

export function CitySelectionNote({ title = "Så väljer vi ut firmorna", text, lastUpdated }) {
  if (!text && !lastUpdated) return null;
  return (
    <div style={{ marginTop: "48px" }}>
      {text && (
        <div
          style={{
            background: "var(--white)",
            borderRadius: "var(--r-card)",
            padding: "24px 28px",
            marginBottom: lastUpdated ? "16px" : 0,
          }}
        >
          <h2 className="h2-filter" style={{ marginBottom: "10px" }}>
            {title}
          </h2>
          <p style={{ margin: 0, maxWidth: "65ch", color: "var(--text-2)" }}>{text}</p>
        </div>
      )}
      {lastUpdated && (
        <p style={{ margin: 0, fontSize: "14px", color: "var(--text-2)" }}>
          Senast uppdaterad {lastUpdated}.
        </p>
      )}
    </div>
  );
}

export function CityDistrictsSection({ title, intro, districts = [] }) {
  if (!districts || districts.length === 0) return null;
  return (
    <div style={{ marginTop: "56px" }}>
      {title && <h2 className="h2-filter" style={{ marginBottom: "12px" }}>{title}</h2>}
      {intro && (
        <p style={{ margin: "0 0 20px", maxWidth: "60ch", color: "var(--text-2)" }}>
          {intro}
        </p>
      )}
      <div className="filter-pills">
        {districts.map((d) => (
          <FilterPill key={d.slug} label={d.name} count={d.count} href={d.href || `/${d.slug}/`} />
        ))}
      </div>
    </div>
  );
}

export function CityFaqSection({ cityName, prep = "i", faq = [] }) {
  if (!faq || faq.length === 0) return null;
  return (
    <div className="split-layout" style={{ marginTop: "72px" }}>
      <h2 className="h2-split">
        Vanliga frågor om städfirmor {prep} {cityName}
      </h2>
      <Accordion items={faq.map((f) => ({ question: f.q, answer: f.a }))} />
    </div>
  );
}

export function StockholmMainDistrictsGrid({ districts = [] }) {
  if (!districts.length) return null;
  return (
    <div style={{ marginTop: "72px" }}>
      <h2 className="h2-filter" style={{ marginBottom: "12px" }}>
        Städfirmor i Stockholms stadsdelar och förorter
      </h2>
      <p style={{ margin: "0 0 24px", color: "var(--text-2)", maxWidth: "60ch" }}>
        Hitta och jämför lokala städföretag i specifika delar av Stockholm:
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "var(--gap)",
        }}
      >
        {districts.map((d) => (
          <div
            key={d.slug}
            style={{
              padding: "18px 20px",
              background: "var(--white)",
              borderRadius: "var(--r-tile)",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <Link
              href={`/${d.slug}/`}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontWeight: 600,
                fontSize: "17px",
              }}
            >
              <span>
                Städfirmor {d.prep} {d.name}
              </span>
              <span style={{ fontSize: "14px", color: "var(--text-2)", fontWeight: 400 }}>
                {d.count} st
              </span>
            </Link>
            <div
              style={{
                fontSize: "14px",
                color: "var(--text-2)",
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              <Link href={`/tjanster/flyttstadning/${d.slug}/`} style={{ textDecoration: "underline" }}>
                Flyttstädning {d.prep} {d.name}
              </Link>
              <span>·</span>
              <Link href={`/tjanster/hemstadning/${d.slug}/`} style={{ textDecoration: "underline" }}>
                Hemstädning {d.prep} {d.name}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
