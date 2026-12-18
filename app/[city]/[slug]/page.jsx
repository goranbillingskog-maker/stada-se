import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllCompanies,
  getCompany,
  getCity,
  getCompaniesByCity,
  SITE_URL,
  placePreposition,
  formatCompanyLocation,
  formatCompanyAddressSchema,
} from "../../../lib/data.js";
import FirmLogo from "../../../components/FirmLogo.jsx";
import Pips from "../../../components/Pips.jsx";
import RatingBadge from "../../../components/RatingBadge.jsx";
import Breadcrumbs from "../../../components/Breadcrumbs.jsx";
import { JsonLd } from "../../../components/Ui.jsx";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCompanies().map((c) => ({ city: c.citySlug, slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { city, slug } = await params;
  const c = getCompany(city, slug);
  if (!c) return {};
  const ratingPart = c.rating
    ? ` Betyg ${c.rating.toFixed(1).replace(".", ",")}/5 (${c.reviews ?? 0} omdömen).`
    : "";
  const prep = placePreposition(c.citySlug);
  const loc = formatCompanyLocation(c);
  return {
    title: `${c.name} – Städfirma ${prep} ${c.city}`,
    description: `${c.name} (${loc}): ${c.services
      .slice(0, 4)
      .join(", ")}.${ratingPart} Se tjänster, RUT-avdrag och kontaktuppgifter.`,
    alternates: { canonical: `/${c.citySlug}/${c.slug}/` },
  };
}

const SERVICE_PILL_COLORS = ["var(--mint)", "var(--water)", "var(--white)", "var(--pale)"];

function formatRangeDashes(val) {
  return String(val || "").replace(/(\d)\s*-\s*(\d)/g, "$1–$2");
}

function formatEmployeesFact(employees) {
  if (!employees) return null;
  const raw = String(employees).trim();
  const shortPart = formatRangeDashes(raw.split("(")[0].split(",")[0].trim());
  const hasParen = raw.includes("(");
  const isNational = /nationell|rikstäckande|koncern|totalt/i.test(raw);
  const label = isNational ? "Anställda (totalt i bolaget)" : "Anställda";
  const value = shortPart.length > 0 && shortPart.length <= 14 ? shortPart : raw.slice(0, 14);
  return {
    value,
    label,
    isLarge: value.length <= 10,
  };
}

function formatRutFact(rutAvdrag) {
  if (!rutAvdrag || rutAvdrag === "Okänt") return null;
  const raw = String(rutAvdrag).trim();
  if (/^ja\b/i.test(raw)) {
    const has50 = /50\s*%/.test(raw);
    return {
      value: "Ja",
      label: has50 ? "RUT-avdrag, 50 % på fakturan" : "RUT-avdrag",
      isLarge: true,
    };
  }
  if (/^nej\b/i.test(raw)) {
    return { value: "Nej", label: "RUT-avdrag", isLarge: true };
  }
  return { value: raw.slice(0, 14), label: "RUT-avdrag", isLarge: raw.length <= 10 };
}

function formatPriceFact(pricingInfo) {
  if (!pricingInfo) return null;
  const text = String(pricingInfo).trim();
  const hourlyMatch = text.match(/(?:från\s+)?(\d[\d\s]*)\s*kr\s*(?:\/\s*(?:h|tim|timme)|per\s+timme)/i);
  if (hourlyMatch) {
    const amount = hourlyMatch[1].trim();
    const hasRut = /rut/i.test(text);
    const hasFrom = /från/i.test(text);
    return {
      value: `${amount} kr`,
      label: `${hasFrom ? "från " : ""}${amount} kr per timme${hasRut ? " efter RUT-avdrag" : ""}`,
      isLarge: true,
    };
  }
  if (text.length <= 24) {
    return { value: formatRangeDashes(text), label: "Pris", isLarge: false };
  }
  if (/kostnadsfri offert|individuell offert|offert/i.test(text)) {
    return { value: "Offert", label: "Pris enligt offert", isLarge: true };
  }
  return null;
}

export default async function CompanyPage({ params }) {
  const { city, slug } = await params;
  const c = getCompany(city, slug);
  if (!c) notFound();
  const cityInfo = getCity(city);
  const prep = placePreposition(c.citySlug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    ...(c.website ? { url: c.website } : {}),
    ...(c.phone ? { telephone: c.phone } : {}),
    address: formatCompanyAddressSchema(c),
    ...(c.rating && c.reviews
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: c.rating,
            reviewCount: c.reviews,
            bestRating: 5,
          },
        }
      : {}),
    ...(c.services.length
      ? { makesOffer: c.services.map((s) => ({ "@type": "Offer", name: s })) }
      : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hem", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: `Städfirmor ${prep} ${c.city}`,
        item: `${SITE_URL}/${c.citySlug}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: c.name,
        item: `${SITE_URL}/${c.citySlug}/${c.slug}/`,
      },
    ],
  };

  const breadcrumbItems = [
    { label: "Hem", href: "/" },
    {
      label: `Städfirmor ${prep} ${cityInfo?.name ?? c.city}`,
      href: `/${c.citySlug}/`,
    },
    { label: c.name },
  ];

  // Tjänstebeskrivningar
  const descMap = new Map();
  if (c.serviceDescriptions) {
    for (const part of c.serviceDescriptions.split("|")) {
      const [sName, ...rest] = part.split(":");
      if (sName && rest.length) {
        descMap.set(sName.trim().toLowerCase(), rest.join(":").trim());
      }
    }
  }

  // Faktakakel (visa bara fält som finns, alltid korta värden så inget spiller över)
  const employeesFact = formatEmployeesFact(c.employees);
  const priceFact = formatPriceFact(c.pricingInfo);
  const rutFact = formatRutFact(c.rutAvdrag);
  const factTiles = [
    c.foundedYear
      ? { key: "founded", bg: "var(--mint)", value: String(c.foundedYear), label: "Grundat", isLarge: true }
      : null,
    employeesFact
      ? { key: "employees", bg: "var(--water)", value: employeesFact.value, label: employeesFact.label, isLarge: employeesFact.isLarge }
      : null,
    priceFact
      ? { key: "price", bg: "var(--white)", value: priceFact.value, label: priceFact.label, isLarge: priceFact.isLarge }
      : null,
    rutFact
      ? { key: "rut", bg: "var(--pale)", value: rutFact.value, label: rutFact.label, isLarge: rutFact.isLarge }
      : null,
  ].filter(Boolean);

  // Om firman (behåll befintlig text oförändrad; om ett enda långt stycke -> första meningen som ingress)
  let aboutParagraphs = c.about
    ? c.about.split("\n\n").map((p) => p.trim()).filter(Boolean)
    : [];
  if (aboutParagraphs.length === 1 && aboutParagraphs[0].length > 220) {
    const match = aboutParagraphs[0].match(/^(.+?[.!?])\s+([\s\S]+)$/);
    if (match && match[1].length >= 40 && match[2].length >= 40) {
      aboutParagraphs = [match[1], match[2]];
    }
  }
  const aboutFirst = aboutParagraphs[0] || "";
  const aboutRest = aboutParagraphs.slice(1);

  // Första tjänstens beskrivning (om den finns)
  const firstService = c.services && c.services.length > 0 ? c.services[0] : null;
  const firstServiceDesc = firstService ? descMap.get(firstService.toLowerCase()) : null;

  // Företagsuppgifter (visa bara fält som finns)
  const infoRows = [
    c.legalName && ["Juridiskt namn", c.legalName],
    c.orgNumber && ["Organisationsnummer", c.orgNumber],
    c.legalForm && ["Bolagsform", c.legalForm],
    c.address && [
      "Adress",
      `${c.address}${c.postalCode ? `, ${c.postalCode}` : ""} ${formatCompanyLocation(c)}`,
    ],
    c.foundedYear && ["Grundat", c.foundedYear],
    c.founder && ["Grundare", c.founder],
    c.employees && ["Antal anställda", formatRangeDashes(c.employees)],
    c.rutAvdrag && c.rutAvdrag !== "Okänt" && ["RUT-avdrag", c.rutAvdrag],
    c.certifications?.length > 0 && ["Certifieringar", c.certifications.join(", ")],
    c.languages?.length > 0 && ["Språk", c.languages.join(", ")],
    c.pricingInfo && ["Pris", c.pricingInfo],
    c.bookingMethod && ["Bokning", c.bookingMethod],
  ].filter(Boolean);

  // Fler högt betygsatta firmor i samma område/stad (minst 10 omdömen, utan aktuell firma)
  let otherTopFirms = getCompaniesByCity(c.citySlug)
    .filter((other) => other.slug !== c.slug && other.rating && other.reviews && other.reviews >= 10)
    .slice(0, 3);

  if (otherTopFirms.length < 2) {
    otherTopFirms = getCompaniesByCity(c.citySlug)
      .filter((other) => other.slug !== c.slug && other.rating)
      .slice(0, 3);
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      {/* 1. BRÖDSMULA, PROFILHUVUD & FAKTAKAKEL */}
      <section className="container" style={{ paddingTop: "8px", paddingBottom: "96px" }}>
        <Breadcrumbs items={breadcrumbItems} />

        <div className={`profile-head ${c.rating ? "" : "profile-head--single"}`.trim()}>
          {/* Vänster: vitt profilkort */}
          <div className="profile-main-card">
            <div style={{ marginBottom: "24px" }}>
              <FirmLogo company={c} variant="profile" />
            </div>

            <h1 className="h1-profile" style={{ marginBottom: "14px", overflowWrap: "break-word" }}>
              {c.name}
            </h1>

            <p style={{ margin: "0 0 6px", fontSize: "22px", fontWeight: 600, lineHeight: 1.25 }}>
              Städfirma {prep} {formatCompanyLocation(c)}
            </p>

            {c.address ? (
              <p style={{ margin: "0 0 28px", fontSize: "15.5px", color: "var(--text-2)" }}>
                {c.address}{c.postalCode ? `, ${c.postalCode}` : ""} {c.city}
              </p>
            ) : (
              <div style={{ height: "24px" }} />
            )}

            {(c.phone || c.email || (c.website && c.hasOwnWebsite !== false)) && (
              <div className="profile-cta">
                {c.phone ? (
                  <a className="btn btn--primary" href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}>
                    Ring {c.phone}
                  </a>
                ) : null}
                {c.email ? (
                  <a className="btn btn--secondary" href={`mailto:${c.email}`}>
                    Mejla
                  </a>
                ) : null}
                {c.website && c.hasOwnWebsite !== false ? (
                  <a
                    className="btn btn--secondary"
                    href={c.website}
                    target="_blank"
                    rel="noopener nofollow"
                  >
                    Besök webbplatsen
                  </a>
                ) : null}
              </div>
            )}

            <p style={{ margin: "20px 0 0", maxWidth: "52ch", fontSize: "14.5px", color: "var(--text-2)" }}>
              Du kontaktar företaget direkt. Städtorget är en oberoende katalog och tar inte emot din förfrågan.
            </p>

            {c.notice ? (
              <div
                style={{
                  marginTop: "20px",
                  padding: "14px 18px",
                  background: "var(--pale)",
                  borderRadius: "var(--r-tile)",
                  color: "var(--ink)",
                  fontSize: "15px",
                  lineHeight: 1.5,
                }}
              >
                <strong>Viktig information:</strong> {c.notice}
              </div>
            ) : null}
          </div>

          {/* Höger: gult betygskort */}
          {c.rating ? (
            <div className="profile-rating-card">
              <div style={{ fontSize: "16px", fontWeight: 600 }}>Betyg på Google</div>

              <div className="profile-rating-num">
                {c.rating.toFixed(1).replace(".", ",")}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Pips rating={c.rating} />
                {c.reviews ? (
                  <span style={{ fontSize: "15px", color: "var(--ink)" }}>
                    {c.reviews.toLocaleString("sv-SE")} omdömen
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>

        {/* Faktakakel direkt under profilhuvudet */}
        {factTiles.length > 0 && (
          <div className="facts-grid">
            {factTiles.map((f) => (
              <div key={f.key} className="fact-card" style={{ background: f.bg }}>
                <span className={`fact-val ${f.isLarge ? "" : "fact-val--sm"}`.trim()}>
                  {f.value}
                </span>
                <span className="fact-label">{f.label}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. OM FIRMAN */}
      {c.about ? (
        <section className="container" style={{ paddingBottom: "96px" }}>
          <div className="split-layout">
            <h2 className="h2-split">Om {c.name}</h2>
            <div style={{ maxWidth: "38em" }}>
              <p
                style={{
                  margin: aboutRest.length > 0 ? "0 0 18px" : 0,
                  fontSize: "25px",
                  fontWeight: 500,
                  letterSpacing: "-0.015em",
                  lineHeight: 1.4,
                  color: "var(--ink)",
                }}
              >
                {aboutFirst}
              </p>
              {aboutRest.map((p, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: idx < aboutRest.length - 1 ? "0 0 16px" : 0,
                    fontSize: "17.5px",
                    lineHeight: 1.55,
                    color: "var(--text-2)",
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 3. TJÄNSTER (stora piller) */}
      {c.services && c.services.length > 0 ? (
        <section className="container" style={{ paddingBottom: "96px" }}>
          <h2 className="h2-split" style={{ marginBottom: "12px" }}>
            Tjänster
          </h2>
          {c.serviceAreas ? (
            <p style={{ margin: "0 0 24px", maxWidth: "56ch", color: "var(--text-2)" }}>
              {c.serviceAreas}
            </p>
          ) : (
            <div style={{ height: "12px" }} />
          )}

          <div className="service-pills">
            {c.services.map((s, idx) => (
              <span
                key={s}
                className="service-pill"
                style={{
                  background:
                    idx === 0
                      ? "var(--sun)"
                      : SERVICE_PILL_COLORS[(idx - 1) % SERVICE_PILL_COLORS.length],
                }}
              >
                {s}
              </span>
            ))}
          </div>

          {firstService && firstServiceDesc ? (
            <p style={{ margin: "18px 0 0", maxWidth: "60ch", fontSize: "15.5px", color: "var(--text-2)" }}>
              {firstService}: {firstServiceDesc}
            </p>
          ) : null}
        </section>
      ) : null}

      {/* KUNDOMDÖMEN (bevaras om data finns) */}
      {c.reviewSnippets && c.reviewSnippets.length > 0 ? (
        <section className="container" style={{ paddingBottom: "96px" }}>
          <div className="split-layout">
            <h2 className="h2-split">Vad kunder säger</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
              {c.reviewSnippets.map((q, i) => (
                <blockquote
                  key={i}
                  style={{
                    margin: 0,
                    padding: "22px 26px",
                    background: "var(--mint)",
                    borderRadius: "var(--r-card)",
                    fontSize: "17.5px",
                    lineHeight: 1.55,
                    color: "var(--ink)",
                  }}
                >
                  ”{q}”
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* 4. FÖRETAGSUPPGIFTER */}
      {infoRows.length > 0 && (
        <section className="container" style={{ paddingBottom: "48px" }}>
          <div className="split-layout">
            <h2 className="h2-split">Företagsuppgifter</h2>
            <div>
              <div className="details-card">
                {infoRows.map(([label, val], idx) => (
                  <div
                    key={label}
                    className={`details-row ${idx === infoRows.length - 1 ? "details-row--last" : ""}`.trim()}
                  >
                    <span className="details-label">{label}</span>
                    <span className="details-val">{val}</span>
                  </div>
                ))}
              </div>
              <p style={{ margin: "14px 0 0", fontSize: "14px", color: "var(--text-2)" }}>
                {c.lastVerified
                  ? `Uppgifterna hämtades från offentliga källor och uppdaterades senast ${c.lastVerified}. `
                  : "Uppgifterna hämtades från offentliga källor. "}
                Stämmer något inte?{" "}
                <a
                  href="mailto:info@stadtorget.se"
                  style={{ color: "inherit", textDecoration: "underline" }}
                >
                  Hör av dig till info@stadtorget.se
                </a>{" "}
                så rättar eller avpublicerar vi profilen.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ÄR DET HÄR DITT FÖRETAG? */}
      <section className="container" style={{ paddingBottom: "80px" }}>
        <div className="claim-box">
          <p className="claim-box-text">
            <strong>Är det här ditt företag?</strong> Uppdatera profilen gratis – lägg
            till priser, tjänster och vilka områden ni täcker.
          </p>
          <a
            className="btn btn--secondary"
            href={`mailto:info@stadtorget.se?subject=${encodeURIComponent(
              c.orgNumber
                ? `Uppdatera profil: ${c.name} (${c.orgNumber})`
                : `Uppdatera profil: ${c.name}`
            )}`}
          >
            Uppdatera profilen
          </a>
        </div>
      </section>

      {/* 5. MÖRK SEKTION: KONTAKT + FLER HÖGT BETYGSATTA FIRMOR */}
      <section className="dark-section on-dark">
        <div className="container">
          <div style={{ marginBottom: otherTopFirms.length > 0 ? "88px" : 0 }}>
            <h2 className="h2-section" style={{ marginBottom: "24px" }}>
              Kontakta {c.name}
            </h2>

            {c.phone ? (
              <a
                className="big-phone"
                href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
              >
                {c.phone}
              </a>
            ) : null}

            <div className="contact-meta">
              {c.email ? (
                <a href={`mailto:${c.email}`} className="contact-link">
                  {c.email}
                </a>
              ) : null}
              {c.website && c.hasOwnWebsite !== false ? (
                <a
                  href={c.website}
                  target="_blank"
                  rel="noopener nofollow"
                  className="contact-link"
                >
                  {c.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </a>
              ) : null}
              {c.address ? (
                <span>
                  {c.address}{c.postalCode ? `, ${c.postalCode}` : ""} {c.city}
                </span>
              ) : null}
            </div>

            <p style={{ margin: "24px 0 0", maxWidth: "56ch", fontSize: "14.5px", color: "var(--on-dark)" }}>
              Du kontaktar företaget direkt. Städtorget är en oberoende katalog och tar inte emot din förfrågan.
            </p>
          </div>

          {otherTopFirms.length > 0 && (
            <div>
              <h2 className="more-heading">
                Fler högt betygsatta firmor {prep} {cityInfo?.name ?? c.city}
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
                {otherTopFirms.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/${other.citySlug}/${other.slug}/`}
                    className="dark-row"
                  >
                    <span className="more-firm-name">{other.name}</span>
                    <div className="dark-row-right">
                      {other.reviews ? (
                        <span className="dark-row-reviews">
                          {other.reviews.toLocaleString("sv-SE")} omdömen
                        </span>
                      ) : null}
                      <RatingBadge rating={other.rating} size="small" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .profile-head {
          display: grid;
          grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
          gap: var(--gap);
          align-items: stretch;
        }

        .profile-head--single {
          grid-template-columns: minmax(0, 1fr);
        }

        .profile-main-card {
          background: var(--white);
          border-radius: var(--r-hero);
          padding: 40px;
        }

        .profile-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .profile-rating-card {
          background: var(--sun);
          color: var(--ink);
          border-radius: var(--r-hero);
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }

        .profile-rating-num {
          font-size: clamp(120px, 12vw, 180px);
          font-weight: 500;
          letter-spacing: -0.07em;
          line-height: 0.8;
        }

        .facts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--gap);
          margin-top: var(--gap);
        }

        .fact-card {
          border-radius: var(--r-card);
          padding: 22px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
          color: var(--ink);
          min-width: 0;
          overflow: hidden;
          overflow-wrap: break-word;
        }

        .fact-val {
          font-size: clamp(42px, 4.4vw, 62px);
          font-weight: 500;
          letter-spacing: -0.05em;
          line-height: 0.95;
        }

        .fact-val--sm {
          font-size: clamp(24px, 2.6vw, 34px);
          letter-spacing: -0.03em;
          line-height: 1.1;
        }

        .fact-label {
          font-size: 15px;
          color: var(--text-2);
          line-height: 1.35;
        }

        .service-pills {
          display: flex;
          flex-wrap: wrap;
          gap: var(--gap);
        }

        .service-pill {
          display: inline-flex;
          align-items: center;
          padding: 14px 24px;
          border-radius: var(--r-pill);
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1.1;
          color: var(--ink);
        }

        .details-card {
          background: var(--white);
          border-radius: var(--r-card);
          padding: 8px 24px;
        }

        .details-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid var(--pale);
          align-items: baseline;
        }

        .details-row--last {
          border-bottom: 0;
        }

        .details-label {
          font-size: 15px;
          color: var(--text-2);
        }

        .details-val {
          font-weight: 600;
          color: var(--ink);
          overflow-wrap: break-word;
        }

        .big-phone {
          display: inline-block;
          font-size: clamp(56px, 8.4vw, 128px);
          font-weight: 500;
          letter-spacing: -0.06em;
          line-height: 1;
          color: var(--sun);
          margin-bottom: 24px;
        }

        .big-phone:hover {
          text-decoration: underline;
          text-underline-offset: 8px;
          text-decoration-thickness: 4px;
        }

        .contact-meta {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 16px;
          color: var(--on-dark);
        }

        .contact-link {
          width: fit-content;
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        .contact-link:hover {
          color: var(--sun);
        }

        .more-heading {
          margin: 0 0 24px;
          font-size: clamp(30px, 3vw, 42px);
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1.05;
        }

        .claim-box {
          background: var(--white);
          border-radius: var(--r-card);
          padding: 24px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .claim-box-text {
          margin: 0;
          max-width: 56ch;
          font-size: 16px;
          line-height: 1.5;
          color: var(--ink);
        }

        .more-firm-name {
          font-size: 26px;
          font-weight: 600;
          letter-spacing: -0.03em;
          line-height: 1.15;
        }

        @media (max-width: 1100px) {
          .profile-head {
            grid-template-columns: minmax(0, 1fr);
          }
          .profile-rating-card {
            flex-direction: row;
            align-items: center;
            flex-wrap: wrap;
          }
          .profile-rating-num {
            font-size: clamp(80px, 14vw, 120px);
          }
        }

        @media (max-width: 760px) {
          .profile-main-card {
            padding: 24px;
          }
          .profile-rating-card {
            padding: 24px;
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
          }
          .facts-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .fact-card {
            padding: 18px;
          }
          .service-pill {
            padding: 10px 18px;
            font-size: 17px;
          }
          .details-card {
            padding: 6px 18px;
          }
          .details-row {
            grid-template-columns: minmax(0, 1fr);
            gap: 4px;
            padding: 14px 0;
          }
          .claim-box {
            padding: 20px;
            align-items: flex-start;
          }
          .big-phone {
            font-size: clamp(40px, 11vw, 56px);
          }
          .more-firm-name {
            font-size: 21px;
          }
        }
      `}</style>
    </>
  );
}
