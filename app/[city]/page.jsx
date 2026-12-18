import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCities,
  getCity,
  getCompaniesByCity,
  STOCKHOLM_DISTRICTS,
  SITE_URL,
  placePreposition,
} from "../../lib/data.js";
import { SERVICES, companiesForService } from "../../lib/services.js";
import CompanyCard from "../../components/CompanyCard.jsx";
import Breadcrumbs from "../../components/Breadcrumbs.jsx";
import FilterPill from "../../components/FilterPill.jsx";
import Tile from "../../components/Tile.jsx";
import { JsonLd } from "../../components/Ui.jsx";
import {
  CityPriceSection,
  CityRutBox,
  CitySelectionNote,
  CityDistrictsSection,
  CityFaqSection,
  StockholmMainDistrictsGrid,
} from "../../components/CityContentBlocks.jsx";
import cityContent from "../../data/city_content.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCities().map((c) => ({ city: c.slug }));
}

const OTHER_CITY_COLORS = ["mint", "water", "pale"];

export async function generateMetadata({ params }) {
  const { city } = await params;
  const cityInfo = getCity(city);
  if (!cityInfo) return {};
  const custom = cityContent[cityInfo.slug] || null;
  const companies = getCompaniesByCity(city);
  const rated = companies.filter((c) => c.rating);
  const avg =
    rated.length > 0
      ? (rated.reduce((a, c) => a + c.rating, 0) / rated.length).toFixed(1).replace(".", ",")
      : null;

  const replacePlaceholders = (text) => {
    if (!text) return "";
    return text
      .replaceAll("[ANTAL FÖRETAG]", companies.length)
      .replaceAll("[BETYG]", avg || "[VÄRDE SAKNAS]");
  };

  const prep = placePreposition(cityInfo.slug);
  const title = custom?.title
    ? replacePlaceholders(custom.title)
    : `Städfirma ${cityInfo.name} – jämför ${companies.length} städfirmor med omdömen`;
  const description = custom?.description
    ? replacePlaceholders(custom.description)
    : `Hitta städfirma ${prep} ${cityInfo.name}. Jämför ${companies.length} städfirmor med Google-omdömen, tjänster, RUT-avdrag och kontaktuppgifter. Hemstädning, flyttstädning och kontorsstädning ${prep} ${cityInfo.name}.`;

  return {
    title,
    description,
    alternates: { canonical: `/${cityInfo.slug}/` },
  };
}

export default async function CityPage({ params }) {
  const { city } = await params;
  const cityInfo = getCity(city);
  if (!cityInfo) notFound();

  const companies = getCompaniesByCity(city);
  const withRut = companies.filter((c) => c.rutAvdrag === "Ja").length;
  const serviceChips = SERVICES.map((s) => ({
    ...s,
    count: companiesForService(s.slug, city).length,
  }))
    .filter((s) => s.count > 0)
    .sort((a, b) => b.count - a.count);

  const rated = companies.filter((c) => c.rating);
  const avg =
    rated.length >= 3
      ? (rated.reduce((a, c) => a + c.rating, 0) / rated.length).toFixed(1).replace(".", ",")
      : null;

  const custom = cityContent[cityInfo.slug] || null;
  const isStockholmDistrict = STOCKHOLM_DISTRICTS.some((d) => d.slug === cityInfo.slug);
  const isStockholmMain = cityInfo.slug === "stockholm";

  const replacePlaceholders = (text) => {
    if (!text) return "";
    let out = text.replaceAll("[ANTAL FÖRETAG]", companies.length);
    if (avg) {
      return out.replaceAll("[BETYG]", avg);
    }
    // Om färre än 3 firmor har betyg: ta bort meningen/frasen om snittbetyg helt
    out = out
      .replace(/\s*Firmorna i [^.]*?\[BETYG\][^.]*\./g, "")
      .replace(/\s*\(snittbetyg \[BETYG\] av 5\)/g, "")
      .replace(/\s*(?:och|med)\s+ett\s+(?:starkt\s+)?(?:snittbetyg|genomsnittligt betyg)\s+på\s+\[BETYG\]\s+av\s+5/g, "")
      .replace(/\s*\[BETYG\]/g, "")
      .replace(/\s+\./g, ".")
      .replace(/\s{2,}/g, " ")
      .trim();
    return out;
  };

  const prep = placePreposition(cityInfo.slug);

  const liveIntroText = custom
    ? replacePlaceholders(custom.introtext)
    : `Här hittar du ${companies.length} städfirmor ${prep} ${cityInfo.name}${
        avg
          ? `, med ett genomsnittligt Google-betyg på ${avg} av 5`
          : ""
      }. ${
        withRut
          ? `${withRut} av firmorna erbjuder RUT-avdrag, vilket halverar arbetskostnaden för dig som privatperson.`
          : ""
      } Jämför betyg och tjänster nedan och kontakta firmorna direkt – helt gratis.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Städfirmor ${prep} ${cityInfo.name}`,
    numberOfItems: companies.length,
    itemListElement: companies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${SITE_URL}/${c.citySlug}/${c.slug}/`,
    })),
  };

  const breadcrumbItems = isStockholmDistrict
    ? [
        { label: "Hem", href: "/" },
        { label: "Stockholm", href: "/stockholm/" },
        { label: `Städfirmor ${prep} ${cityInfo.name}` },
      ]
    : [
        { label: "Hem", href: "/" },
        { label: `Städfirmor ${prep} ${cityInfo.name}` },
      ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: isStockholmDistrict
      ? [
          { "@type": "ListItem", position: 1, name: "Hem", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Stockholm", item: `${SITE_URL}/stockholm/` },
          {
            "@type": "ListItem",
            position: 3,
            name: `Städfirmor ${prep} ${cityInfo.name}`,
            item: `${SITE_URL}/${cityInfo.slug}/`,
          },
        ]
      : [
          { "@type": "ListItem", position: 1, name: "Hem", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: `Städfirmor ${prep} ${cityInfo.name}`,
            item: `${SITE_URL}/${cityInfo.slug}/`,
          },
        ],
  };

  const faqJsonLd =
    custom && custom.faq && custom.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: custom.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const allCities = getCities();
  const otherCities = allCities
    .filter((c) => c.slug !== cityInfo.slug)
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);

  const stockholmMainDistricts = isStockholmMain
    ? STOCKHOLM_DISTRICTS.map((d) => ({
        ...d,
        prep: placePreposition(d.slug),
        count: getCompaniesByCity(d.slug).length,
      }))
    : [];

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      {/* 1. BRÖDSMULA & HERO */}
      <section className="container city-hero-section">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="city-hero">
          <div>
            <h1 className="h1-city" style={{ marginBottom: "16px" }}>
              Städfirmor {prep} {cityInfo.name}
            </h1>
            <p className="lead" style={{ margin: 0, maxWidth: "60ch" }}>
              {liveIntroText}
            </p>
          </div>

          <div className="city-stats">
            <div className="stat-tile" style={{ background: "var(--sun)" }}>
              <span className="stat-tile-num">{companies.length}</span>
              <span className="stat-tile-label">Städfirmor</span>
            </div>

            {avg ? (
              <div className="stat-tile" style={{ background: "var(--mint)" }}>
                <span className="stat-tile-num">{avg}</span>
                <span className="stat-tile-label">Snittbetyg på Google</span>
              </div>
            ) : null}

            <div className="stat-tile" style={{ background: "var(--water)" }}>
              <span className="stat-tile-num">{withRut}</span>
              <span className="stat-tile-label">Med RUT-avdrag</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TJÄNSTEFILTER */}
      {serviceChips.length > 0 && (
        <section className="container city-filter-section">
          <h2 className="h2-filter" style={{ marginBottom: "14px" }}>
            Vad behöver du städat {prep} {cityInfo.name}?
          </h2>
          <div className="filter-pills">
            <FilterPill
              label="Alla tjänster"
              count={companies.length}
              href={`/${cityInfo.slug}/`}
              active
            />
            {serviceChips.map((s) => (
              <FilterPill
                key={s.slug}
                label={s.name}
                count={s.count}
                href={`/tjanster/${s.slug}/${cityInfo.slug}/`}
              />
            ))}
          </div>
        </section>
      )}

      {/* 3. FIRMALISTAN + EV. INNEHÅLLSBLOCK */}
      <section className="container" style={{ paddingBottom: "104px" }}>
        <p style={{ margin: "0 0 16px", fontSize: "15px", color: "var(--text-2)" }}>
          Listan sorteras efter Google-betyg.{" "}
          <Link
            href="/sa-fungerar-stadtorget/"
            style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: "3px" }}
          >
            Hur sorterar vi?
          </Link>
        </p>

        <div className="firm-grid">
          {companies.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>

        {/* Komponenter för innehållsblock – visas bara när data finns */}
        <CityPriceSection cityName={cityInfo.name} prep={prep} prices={custom?.priser} />

        <CityRutBox title={custom?.rutTitle} text={custom?.rutText} />

        {custom?.faktaruta && (
          <div
            style={{
              marginTop: "56px",
              background: "var(--sun)",
              borderRadius: "var(--r-card)",
              padding: "28px 32px",
              color: "var(--ink)",
            }}
          >
            <h2 className="h2-filter" style={{ marginBottom: "12px" }}>
              {custom.faktaruta.title}
            </h2>
            <p style={{ margin: 0, maxWidth: "65ch", lineHeight: 1.55 }}>
              {custom.faktaruta.text}
            </p>
          </div>
        )}

        {isStockholmDistrict && (
          <CityDistrictsSection
            title="Städfirmor i hela Stockholm"
            intro={
              <>
                Behöver du städhjälp i andra delar av länet? Se{" "}
                <Link href="/stockholm/" style={{ textDecoration: "underline", fontWeight: 600 }}>
                  alla städfirmor i Stockholm
                </Link>{" "}
                eller utforska närliggande stadsdelar:
              </>
            }
            districts={STOCKHOLM_DISTRICTS.filter((d) => d.slug !== cityInfo.slug).slice(0, 6)}
          />
        )}

        {isStockholmMain && (
          <StockholmMainDistrictsGrid districts={stockholmMainDistricts} />
        )}

        <CityFaqSection cityName={cityInfo.name} prep={prep} faq={custom?.faq} />

        <CitySelectionNote text={custom?.urval} lastUpdated={custom?.lastUpdated} />
      </section>

      {/* 4. STÄDFIRMOR I ANDRA STÄDER (mörk sektion) */}
      <section className="dark-section on-dark">
        <div className="container">
          <h2 className="h2-section" style={{ marginBottom: "14px" }}>
            Städfirmor i andra städer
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
            Bor du någon annanstans? Välj din stad.
          </p>

          <div className="city-grid-4">
            {otherCities.map((c, i) => (
              <Tile
                key={c.slug}
                href={`/${c.slug}/`}
                color={OTHER_CITY_COLORS[i % OTHER_CITY_COLORS.length]}
                variant="city"
              >
                <span className="tile-city-name">{c.name}</span>
                <span className="tile-sub">{c.count} firmor</span>
              </Tile>
            ))}

            <Tile href="/#stader" color="sun" variant="city">
              <span className="tile-city-name">Alla {allCities.length} orter</span>
              <span className="tile-sub">Se hela listan</span>
            </Tile>
          </div>
        </div>
      </section>
    </>
  );
}
