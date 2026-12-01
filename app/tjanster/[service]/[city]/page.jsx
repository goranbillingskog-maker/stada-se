import Link from "next/link";
import { notFound } from "next/navigation";
import { getCity, SITE_URL, placePreposition } from "../../../../lib/data.js";
import {
  SERVICES,
  getService,
  companiesForService,
  serviceCityCombos,
  citiesForService,
  CITY_COORDS,
} from "../../../../lib/services.js";
import CompanyCard from "../../../../components/CompanyCard.jsx";
import Breadcrumbs from "../../../../components/Breadcrumbs.jsx";
import Accordion from "../../../../components/Accordion.jsx";
import { JsonLd } from "../../../../components/Ui.jsx";
import serviceCityContent from "../../../../data/service_city_content.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceCityCombos().map((c) => ({ service: c.service, city: c.city }));
}

export async function generateMetadata({ params }) {
  const { service, city } = await params;
  const s = getService(service);
  const cityInfo = getCity(city);
  if (!s || !cityInfo) return {};
  const list = companiesForService(service, city);
  const isB2B = ["kontorsstadning", "byggstadning", "trappstadning"].includes(service);
  const contentKey = `${s.slug}/${cityInfo.slug}`;
  const customContent = serviceCityContent[contentKey] || null;
  const prep = placePreposition(cityInfo.slug);

  const rated = list.filter((c) => c.rating);
  const avg =
    rated.length > 0
      ? (rated.reduce((a, c) => a + c.rating, 0) / rated.length).toFixed(1).replace(".", ",")
      : null;

  const replacePlaceholders = (text) => {
    if (!text) return "";
    return text
      .replaceAll("[ANTAL FÖRETAG]", list.length)
      .replaceAll("[BETYG]", avg || "[VÄRDE SAKNAS]");
  };

  const title = customContent?.title
    ? replacePlaceholders(customContent.title)
    : `${s.name} ${prep} ${cityInfo.name} – jämför ${list.length} städfirmor`;

  const description = customContent?.description
    ? replacePlaceholders(customContent.description)
    : isB2B
    ? `${s.name} ${prep} ${cityInfo.name}: jämför ${list.length} städfirmor med Google-omdömen och priser. Kontakta firmorna direkt – helt gratis.`
    : `${s.name} ${prep} ${cityInfo.name}: jämför ${list.length} städfirmor med Google-omdömen, priser och RUT-avdrag. Kontakta firmorna direkt – helt gratis.`;

  return {
    title,
    description,
    alternates: { canonical: `/tjanster/${s.slug}/${cityInfo.slug}/` },
  };
}

function getRelatedLinks(serviceSlug, citySlug) {
  const currentCoords = CITY_COORDS[citySlug];
  const allCitiesWithService = citiesForService(serviceSlug);

  let relatedCities = [];
  if (currentCoords) {
    const [lat1, lon1] = currentCoords;
    relatedCities = allCitiesWithService
      .filter((c) => c.slug !== citySlug)
      .map((c) => {
        const coords = CITY_COORDS[c.slug];
        let distance = Infinity;
        if (coords) {
          const [lat2, lon2] = coords;
          distance = Math.sqrt(Math.pow(lat1 - lat2, 2) + Math.pow(lon1 - lon2, 2));
        }
        return { ...c, distance };
      })
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2);
  } else {
    relatedCities = allCitiesWithService
      .filter((c) => c.slug !== citySlug)
      .slice(0, 2);
  }

  const relatedService = SERVICES.find((s) => {
    if (s.slug === serviceSlug) return false;
    return companiesForService(s.slug, citySlug).length > 0;
  });

  return { relatedCities, relatedService };
}

export default async function ServiceCityPage({ params }) {
  const { service, city } = await params;
  const s = getService(service);
  const cityInfo = getCity(city);
  if (!s || !cityInfo) notFound();

  const companies = companiesForService(service, city);
  if (!companies.length) notFound();
  const withRut = companies.filter((c) => c.rutAvdrag === "Ja").length;
  const rated = companies.filter((c) => c.rating);
  const avg =
    rated.length > 0
      ? (rated.reduce((a, c) => a + c.rating, 0) / rated.length).toFixed(1).replace(".", ",")
      : null;

  const isB2B = ["kontorsstadning", "byggstadning", "trappstadning"].includes(s.slug);
  const prep = placePreposition(cityInfo.slug);

  const contentKey = `${s.slug}/${cityInfo.slug}`;
  const customContent = serviceCityContent[contentKey] || null;

  const replacePlaceholders = (text) => {
    if (!text) return "";
    return text
      .replaceAll("[ANTAL FÖRETAG]", companies.length)
      .replaceAll("[BETYG]", avg || "[VÄRDE SAKNAS]");
  };

  const introText = customContent
    ? replacePlaceholders(customContent.introtext)
    : `${s.intro} ${prep.charAt(0).toUpperCase() + prep.slice(1)} ${cityInfo.name} listar vi ${companies.length} städfirmor som erbjuder ${s.name.toLowerCase()}${avg ? `, med ett genomsnittligt betyg på ${avg} av 5` : ""}.${withRut && !isB2B ? ` ${withRut} av dem erbjuder RUT-avdrag.` : ""} Jämför och kontakta firmorna direkt nedan.`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${s.name} ${prep} ${cityInfo.name}`,
    numberOfItems: companies.length,
    itemListElement: companies.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${SITE_URL}/${c.citySlug}/${c.slug}/`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hem", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: s.name, item: `${SITE_URL}/tjanster/${s.slug}/` },
      {
        "@type": "ListItem",
        position: 3,
        name: `${s.name} ${prep} ${cityInfo.name}`,
        item: `${SITE_URL}/tjanster/${s.slug}/${cityInfo.slug}/`,
      },
    ],
  };

  const faqJsonLd =
    customContent && customContent.faq && customContent.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: customContent.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const { relatedCities, relatedService } = getRelatedLinks(s.slug, cityInfo.slug);

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <section className="container" style={{ paddingTop: "8px", paddingBottom: "104px" }}>
        <Breadcrumbs
          items={[
            { label: "Hem", href: "/" },
            { label: s.name, href: `/tjanster/${s.slug}/` },
            { label: cityInfo.name },
          ]}
        />

        <div style={{ maxWidth: "840px", marginBottom: "48px" }}>
          <h1 className="h1-city" style={{ marginBottom: "20px" }}>
            {s.name} {prep} {cityInfo.name}
          </h1>
          <p className="lead" style={{ margin: 0 }}>
            {introText}
          </p>
        </div>

        <p style={{ margin: "0 0 16px", fontSize: "15px", color: "var(--text-2)" }}>
          Listan sorteras efter Google-betyg.
        </p>

        <div className="firm-grid" style={{ marginBottom: "48px" }}>
          {companies.map((c) => (
            <CompanyCard key={c.slug} company={c} hideRut={isB2B} />
          ))}
        </div>

        {s.slug === "flyttstadning" && cityInfo.slug === "sodermalm" && (
          <p style={{ margin: "0 0 36px", fontSize: "15.5px", color: "var(--text-2)" }}>
            Fler städfirmor som utför flyttstädning på Södermalm tillkommer löpande. Se även alla{" "}
            <Link href="/sodermalm/" style={{ textDecoration: "underline" }}>
              städfirmor på Södermalm
            </Link>
            .
          </p>
        )}

        {customContent?.faq && customContent.faq.length > 0 && (
          <div className="split-layout" style={{ marginTop: "72px", marginBottom: "48px" }}>
            <h2 className="h2-split">
              Vanliga frågor om {s.name.toLowerCase()} {prep} {cityInfo.name}
            </h2>
            <Accordion
              items={customContent.faq.map((f) => ({ question: f.q, answer: f.a }))}
            />
          </div>
        )}

        {customContent?.faktaruta && (
          <div
            style={{
              marginTop: "40px",
              marginBottom: "40px",
              background: "var(--mint)",
              borderRadius: "var(--r-card)",
              padding: "28px 32px",
              color: "var(--ink)",
            }}
          >
            <h2 className="h2-filter" style={{ marginBottom: "12px" }}>
              {customContent.faktaruta.title}
            </h2>
            <p style={{ margin: 0, maxWidth: "65ch", lineHeight: 1.55 }}>
              {customContent.faktaruta.text}
            </p>
          </div>
        )}

        <div
          style={{
            marginTop: "48px",
            background: "var(--white)",
            borderRadius: "var(--r-card)",
            padding: "26px 28px",
          }}
        >
          <h3 style={{ fontSize: "24px", fontWeight: 600, letterSpacing: "-0.03em", margin: "0 0 10px" }}>
            Relaterade städtjänster
          </h3>
          <p style={{ margin: "0 0 10px", fontSize: "16px", color: "var(--text-2)" }}>
            Hitta även {s.name.toLowerCase()} i:{" "}
            {relatedCities.map((rc, idx) => (
              <span key={rc.slug}>
                {idx > 0 ? ", " : ""}
                <Link href={`/tjanster/${s.slug}/${rc.slug}/`} style={{ textDecoration: "underline", color: "var(--ink)" }}>
                  {rc.name}
                </Link>
              </span>
            ))}
          </p>
          {relatedService ? (
            <p style={{ margin: 0, fontSize: "16px", color: "var(--text-2)" }}>
              Behöver du andra städtjänster {prep} {cityInfo.name}? Jämför även{" "}
              <Link href={`/tjanster/${relatedService.slug}/${cityInfo.slug}/`} style={{ textDecoration: "underline", color: "var(--ink)" }}>
                {relatedService.name.toLowerCase()} {prep} {cityInfo.name}
              </Link>
              .
            </p>
          ) : null}
        </div>

        <p style={{ margin: "28px 0 0", fontSize: "15px", color: "var(--text-2)" }}>
          Se även{" "}
          <Link href={`/${cityInfo.slug}/`} style={{ textDecoration: "underline", color: "var(--ink)" }}>
            alla städfirmor {prep} {cityInfo.name}
          </Link>{" "}
          eller{" "}
          <Link href={`/tjanster/${s.slug}/`} style={{ textDecoration: "underline", color: "var(--ink)" }}>
            {s.name.toLowerCase()} i andra städer
          </Link>
          .
        </p>
      </section>
    </>
  );
}
