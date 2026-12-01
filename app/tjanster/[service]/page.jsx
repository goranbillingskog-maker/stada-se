import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "../../../lib/data.js";
import {
  SERVICES,
  getService,
  citiesForService,
  companiesForService,
} from "../../../lib/services.js";
import { ARTICLES } from "../../../data/articles.js";
import Breadcrumbs from "../../../components/Breadcrumbs.jsx";
import Accordion from "../../../components/Accordion.jsx";
import Tile from "../../../components/Tile.jsx";
import { JsonLd } from "../../../components/Ui.jsx";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }) {
  const { service } = await params;
  const s = getService(service);
  if (!s) return {};
  const total = companiesForService(s.slug).length;
  const numCities = citiesForService(s.slug).length;
  const isB2B = ["kontorsstadning", "byggstadning", "trappstadning"].includes(service);
  const description = isB2B
    ? `${s.name}: jämför ${total} städfirmor med omdömen i ${numCities} städer och områden. ${s.intro}`
    : `${s.name}: jämför ${total} städfirmor med omdömen och RUT-avdrag i ${numCities} städer och områden. ${s.intro}`;
  return {
    title: `${s.name} – jämför ${total} städfirmor i ${numCities} städer`,
    description,
    alternates: { canonical: `/tjanster/${s.slug}/` },
  };
}

const CITY_COLORS = ["mint", "water", "white", "pale"];

export default async function ServicePage({ params }) {
  const { service } = await params;
  const s = getService(service);
  if (!s) notFound();

  const cities = citiesForService(s.slug).sort((a, b) => b.serviceCount - a.serviceCount);
  const total = companiesForService(s.slug).length;
  const isB2B = ["kontorsstadning", "byggstadning", "trappstadning"].includes(service);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hem", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: s.name, item: `${SITE_URL}/tjanster/${s.slug}/` },
    ],
  };

  const faqJsonLd =
    s.faq && s.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: s.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  const relevantArticles = ARTICLES.filter((a) => {
    if (s.slug === "flyttstadning" && a.slug === "flyttstadning-checklista") return true;
    if (!isB2B && a.slug === "rut-avdrag-stadning-2026") return true;
    return false;
  });
  const displayArticles = relevantArticles.length > 0 ? relevantArticles : ARTICLES.slice(0, 2);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      {/* 1. BRÖDSMULA & HERO */}
      <section className="container" style={{ paddingTop: "8px", paddingBottom: "64px" }}>
        <Breadcrumbs items={[{ label: "Hem", href: "/" }, { label: s.name }]} />
        <div style={{ maxWidth: "880px" }}>
          <h1 className="h1-city" style={{ marginBottom: "24px" }}>
            {s.name} – jämför firmor i din stad
          </h1>
          <p className="lead" style={{ margin: 0, maxWidth: "56ch" }}>
            {s.intro} Just nu listar vi {total} städfirmor som erbjuder {s.name.toLowerCase()} i{" "}
            {cities.length} städer och områden. Välj din stad nedan.
          </p>
        </div>
      </section>

      {/* 2. PRISAVSNITT: STORT GULT KORT (22px radie) */}
      {s.priceEstimate && (
        <section className="container" style={{ paddingBottom: "88px" }}>
          <div className="svc-price-hero">
            <div className="svc-price-left">
              <span style={{ fontSize: "15px", fontWeight: 600 }}>
                Ungefärligt pris
              </span>
              <div className="svc-price-big">{s.priceEstimate}</div>
            </div>
            <div className="svc-price-right">
              <h2 className="h2-filter" style={{ marginBottom: "14px" }}>
                Vad kostar {s.name.toLowerCase()}?
              </h2>
              <p style={{ margin: 0, fontSize: "17.5px", lineHeight: 1.55, color: "var(--ink)" }}>
                {s.priceRange}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 3. STADSVÄLJARE (på ljus botten, flest firmor först) */}
      <section className="container" style={{ paddingBottom: "96px" }}>
        <h2 className="h2-section" style={{ marginBottom: "28px" }}>
          Välj stad för {s.name.toLowerCase()}
        </h2>
        <div className="city-grid-4">
          {cities.map((c, i) => (
            <Tile
              key={c.slug}
              href={`/tjanster/${s.slug}/${c.slug}/`}
              color={CITY_COLORS[i % CITY_COLORS.length]}
              variant="city"
            >
              <span className="tile-city-name">{c.name}</span>
              <span className="tile-sub">{c.serviceCount} firmor</span>
            </Tile>
          ))}
        </div>
      </section>

      {/* 4. FAQ */}
      {s.faq && s.faq.length > 0 && (
        <section className="container" style={{ paddingBottom: "96px" }}>
          <div className="split-layout">
            <h2 className="h2-split">
              Vanliga frågor om {s.name.toLowerCase()}
            </h2>
            <Accordion
              items={s.faq.map((item) => ({
                question: item.question,
                answer: item.answer,
              }))}
            />
          </div>
        </section>
      )}

      {/* 5. GUIDER OCH ARTIKLAR */}
      {displayArticles.length > 0 && (
        <section className="container" style={{ paddingBottom: "104px" }}>
          <h2 className="h2-section" style={{ marginBottom: "24px" }}>
            Guider och artiklar
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
            {displayArticles.map((art) => (
              <Link
                key={art.slug}
                href={`/blogg/${art.slug}/`}
                className="blog-row"
              >
                <span className="blog-row-title">{art.title}</span>
                <span className="blog-row-meta">{art.publishedAt}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <style>{`
        .svc-price-hero {
          display: grid;
          grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
          gap: 40px;
          align-items: center;
          background: var(--sun);
          color: var(--ink);
          border-radius: var(--r-hero);
          padding: 40px;
        }

        .svc-price-left {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .svc-price-big {
          font-size: clamp(44px, 5.2vw, 72px);
          font-weight: 500;
          letter-spacing: -0.05em;
          line-height: 0.95;
        }

        @media (max-width: 1100px) {
          .svc-price-hero {
            grid-template-columns: minmax(0, 1fr);
            gap: 24px;
            padding: 28px;
          }
        }
      `}</style>
    </>
  );
}
