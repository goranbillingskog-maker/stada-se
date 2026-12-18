import Link from "next/link";
import {
  getCities,
  getAllCompanies,
  getTopCompanies,
  formatCompanyLocation,
  SITE_URL,
} from "../lib/data.js";
import { SERVICES, PRICE_ESTIMATES } from "../lib/services.js";
import { JsonLd } from "../components/Ui.jsx";
import SearchField from "../components/SearchField.jsx";
import HomeWall from "../components/HomeWall.jsx";
import RatingBadge from "../components/RatingBadge.jsx";
import FilterPill from "../components/FilterPill.jsx";
import Accordion from "../components/Accordion.jsx";

export function generateMetadata() {
  const count = getAllCompanies().length;
  return {
    title: {
      absolute: `Hitta städfirma i din stad – jämför ${count} städfirmor | Städtorget`,
    },
    description:
      "Jämför städfirmor i 45 städer och områden i Sverige. Se Google-omdömen, tjänster, priser och RUT-avdrag. Hitta rätt städhjälp – hemstädning, flyttstädning och kontorsstädning.",
    alternates: { canonical: "/" },
  };
}

const FAQ = [
  {
    q: "Vad kostar en städfirma?",
    a: `Priset varierar med tjänst och stad. Hemstädning kostar ofta ${PRICE_ESTIMATES.hemstadning.faqText}, medan flyttstädning vanligen prissätts per kvadratmeter. Kontakta flera firmor och jämför offerter innan du bestämmer dig.`,
  },
  {
    q: "Vad är RUT-avdrag och vem kan använda det?",
    a: "RUT-avdraget ger dig som privatperson 50 % rabatt på arbetskostnaden för hushållsnära tjänster som hemstädning och flyttstädning, direkt på fakturan. De flesta städfirmor hanterar avdraget åt dig – på varje firmas sida ser du om de erbjuder RUT.",
  },
  {
    q: "Hur väljer jag rätt städfirma?",
    a: "Titta på omdömen från tidigare kunder, kontrollera att företaget har organisationsnummer och F-skatt, fråga om försäkring och kollektivavtal, och jämför alltid minst två offerter. På Städtorget ser du betyg och företagsuppgifter samlade på ett ställe.",
  },
  {
    q: "Är det gratis att använda Städtorget?",
    a: "Ja. Städtorget är en fri katalog – du kontaktar städfirmorna direkt utan mellanhänder, förbindelser eller dolda avgifter.",
  },
];

const SERVICE_CARD_ORDER = [
  { slug: "hemstadning", pillColor: "var(--sun)" },
  { slug: "flyttstadning", pillColor: "var(--mint)" },
  { slug: "storstadning", pillColor: "var(--water)" },
  { slug: "fonsterputs", pillColor: "var(--mint)" },
  { slug: "byggstadning", pillColor: "var(--water)" },
  { slug: "kontorsstadning", pillColor: "var(--pale)" },
  { slug: "trappstadning", pillColor: "var(--pale)" },
];

export default function HomePage() {
  const cities = getCities();
  const companies = getAllCompanies();
  const top = getTopCompanies(5);

  const orderedServices = SERVICE_CARD_ORDER.map((item) => {
    const svc = SERVICES.find((s) => s.slug === item.slug);
    return svc ? { ...svc, pillColor: item.pillColor } : null;
  }).filter(Boolean);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Städtorget",
    url: SITE_URL,
  };

  const accordionItems = FAQ.map((f) => ({
    question: f.q,
    answer: f.a,
  }));

  return (
    <div>
      <JsonLd data={siteJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* 1. HERO (centrerad) */}
      <section className="container home-hero">
        <h1 className="h1-home home-hero-title">
          Hitta rätt städfirma – utan att leta
        </h1>
        <p className="lead home-hero-lead">
          Jämför {companies.length} städfirmor i Sveriges största städer och
          områden. Riktiga omdömen, tydliga tjänster, RUT-avdrag – och du
          kontaktar firmorna direkt, helt gratis.
        </p>
        <SearchField centered />
      </section>

      {/* 2. KAKELVÄGGEN (#stader) */}
      <section id="stader" className="container" style={{ paddingBottom: "104px" }}>
        <HomeWall totalCities={cities.length} />
        <p
          style={{
            margin: "16px auto 0",
            textAlign: "center",
            fontSize: "15px",
            color: "var(--text-2)",
          }}
        >
          Kaklen visar de 16 orterna med flest firmor. Högst betyg räknar bara
          firmor med minst 10 Google-omdömen.
        </p>
      </section>

      {/* 3. VAD BEHÖVER DU HJÄLP MED? (#tjanster) */}
      <section id="tjanster" className="container" style={{ paddingBottom: "104px" }}>
        <h2 className="h2-section" style={{ marginBottom: "16px" }}>
          Vad behöver du hjälp med?
        </h2>
        <p className="lead" style={{ margin: "0 0 36px", maxWidth: "54ch" }}>
          Välj tjänst för att se firmor, priser och vad som ingår – i just din
          stad. Priserna är ungefärliga, så be alltid firman om offert.
        </p>

        <div className="svc-grid">
          {orderedServices.map((s) => (
            <Link
              key={s.slug}
              href={`/tjanster/${s.slug}/`}
              className="svc-card"
            >
              <div className="svc-card-head">
                <h3 className="svc-card-name">{s.name}</h3>
                <span
                  className="svc-card-price"
                  style={{ background: s.pillColor }}
                >
                  {s.priceEstimate}
                </span>
              </div>
              <p className="svc-card-desc">{s.shortDescription || s.intro}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. MÖRK SEKTION: HÖGST BETYG JUST NU + SÅ FUNKAR DET */}
      <section className="dark-section on-dark">
        <div className="container">
          <div style={{ marginBottom: "96px" }}>
            <h2 className="h2-section" style={{ marginBottom: "14px" }}>
              Högst betyg just nu
            </h2>
            <p
              style={{
                margin: "0 0 36px",
                maxWidth: "52ch",
                fontSize: "20px",
                lineHeight: 1.5,
                color: "var(--on-dark)",
              }}
            >
              Firmor med 5,0 på Google och flest omdömen.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
              {top.map((c) => {
                const locationStr = formatCompanyLocation(c);
                return (
                  <Link
                    key={`${c.citySlug}/${c.slug}`}
                    href={`/${c.citySlug}/${c.slug}/`}
                    className="dark-row"
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="dark-row-name">{c.name}</div>
                      <div className="dark-row-sub">{locationStr}</div>
                    </div>
                    <div className="dark-row-right">
                      {c.reviews ? (
                        <span className="dark-row-reviews">
                          {c.reviews.toLocaleString("sv-SE")} omdömen
                        </span>
                      ) : null}
                      <RatingBadge rating={c.rating || 5} size="row" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="h2-section" style={{ marginBottom: "14px" }}>
              Så funkar det
            </h2>
            <p
              style={{
                margin: "0 0 36px",
                maxWidth: "52ch",
                fontSize: "20px",
                lineHeight: 1.5,
                color: "var(--on-dark)",
              }}
            >
              Tre steg. Inga formulär och inga säljsamtal.
            </p>

            <div className="steps-grid">
              <div className="step-card" style={{ background: "var(--sun)" }}>
                <div className="step-num">1</div>
                <h3 className="step-title">Välj stad eller tjänst</h3>
                <p className="step-text">
                  Börja med din stad eller med det du behöver hjälp med, till
                  exempel hemstädning, flyttstädning eller fönsterputs.
                </p>
              </div>

              <div className="step-card" style={{ background: "var(--mint)" }}>
                <div className="step-num">2</div>
                <h3 className="step-title">Jämför omdömen</h3>
                <p className="step-text">
                  Se Google-betyg, tjänster och om firman erbjuder RUT-avdrag.
                  Allt på samma sida.
                </p>
              </div>

              <div className="step-card" style={{ background: "var(--water)" }}>
                <div className="step-num">3</div>
                <h3 className="step-title">Kontakta firman direkt</h3>
                <p className="step-text">
                  Ring eller mejla de firmor du gillar och jämför offerter. Inga
                  mellanhänder och inga dolda avgifter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="container section-pad">
        <div className="split-layout">
          <div>
            <h2 className="h2-split" style={{ marginBottom: "14px" }}>
              Vanliga frågor om städfirmor
            </h2>
            <p style={{ margin: 0, maxWidth: "34ch", color: "var(--text-2)" }}>
              Det här undrar flest innan de anlitar städhjälp.
            </p>
          </div>
          <Accordion items={accordionItems} />
        </div>
      </section>

      {/* 6. ALLA 45 ORTER (bevarar samtliga interna stadslänkar) */}
      <section
        id="alla-orter"
        className="container"
        style={{ paddingBottom: "104px" }}
      >
        <h2 className="h2-filter" style={{ marginBottom: "12px" }}>
          Städfirmor per stad och område
        </h2>
        <p
          style={{
            margin: "0 0 24px",
            maxWidth: "56ch",
            color: "var(--text-2)",
          }}
        >
          Välj din stad eller ditt område för att se alla städfirmor med
          omdömen, tjänster och kontaktuppgifter.
        </p>
        <div className="filter-pills">
          {cities.map((c) => (
            <FilterPill
              key={c.slug}
              label={c.name}
              count={c.count}
              href={`/${c.slug}/`}
            />
          ))}
        </div>
      </section>

      <style>{`
        .home-hero {
          text-align: center;
          padding-top: 64px;
          padding-bottom: 40px;
        }

        .home-hero-title {
          max-width: 12em;
          margin: 0 auto 24px;
        }

        .home-hero-lead {
          max-width: 34em;
          margin: 0 auto 32px;
        }

        .svc-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: var(--gap);
        }

        .svc-card {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--white);
          border-radius: var(--r-tile);
          padding: 24px 26px;
          color: var(--ink);
          transition: background-color 150ms ease, color 150ms ease;
        }

        .svc-card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }

        .svc-card-name {
          margin: 0;
          font-size: 30px;
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1.05;
        }

        .svc-card-price {
          display: inline-flex;
          align-items: center;
          padding: 6px 14px;
          border-radius: var(--r-pill);
          font-size: 15px;
          font-weight: 600;
          color: var(--ink);
          white-space: nowrap;
          transition: background-color 150ms ease, color 150ms ease;
        }

        .svc-card-desc {
          margin: 0;
          font-size: 16.5px;
          line-height: 1.5;
          color: var(--text-2);
          transition: color 150ms ease;
        }

        .svc-card:hover {
          background: var(--sun);
          color: var(--ink);
        }

        .svc-card:hover .svc-card-desc {
          color: var(--ink);
        }

        .svc-card:hover .svc-card-price {
          background: var(--ink) !important;
          color: var(--white);
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: var(--gap);
        }

        .step-card {
          border-radius: var(--r-card);
          padding: 28px;
          color: var(--ink);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .step-num {
          font-size: 64px;
          font-weight: 500;
          letter-spacing: -0.05em;
          line-height: 1;
          margin-bottom: 8px;
        }

        .step-title {
          margin: 0;
          font-size: 26px;
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.15;
        }

        .step-text {
          margin: 0;
          font-size: 16.5px;
          line-height: 1.5;
          color: var(--ink);
        }

        @media (max-width: 900px) {
          .steps-grid {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (max-width: 760px) {
          .home-hero {
            padding-top: 36px;
            padding-bottom: 28px;
          }
          .svc-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .svc-card {
            padding: 20px;
          }
          .svc-card-name {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  );
}
