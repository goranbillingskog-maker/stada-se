import Link from "next/link";
import { ARTICLES } from "../../data/articles.js";
import Breadcrumbs from "../../components/Breadcrumbs.jsx";

export const metadata = {
  title: "Blogg & Guider om städtjänster",
  description:
    "Läs våra artiklar och guider för att lära dig mer om hemstädning, flyttstädning, RUT-avdrag och hur du hittar bästa städfirman.",
  alternates: { canonical: "/blogg/" },
};

export default function BloggPage() {
  return (
    <section className="container" style={{ paddingTop: "8px", paddingBottom: "104px" }}>
      <Breadcrumbs items={[{ label: "Hem", href: "/" }, { label: "Blogg" }]} />
      <div style={{ maxWidth: "820px", marginBottom: "48px" }}>
        <h1 className="h1-city" style={{ marginBottom: "20px" }}>
          Blogg & guider
        </h1>
        <p className="lead" style={{ margin: 0, maxWidth: "56ch" }}>
          Här samlar vi artiklar, guider och tips för att hjälpa dig att välja rätt städfirma, förstå RUT-avdraget och få bästa möjliga städresultat.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--gap)" }}>
        {ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/blogg/${article.slug}/`}
            className="blog-row"
          >
            <div>
              <span className="blog-row-title" style={{ marginBottom: "6px" }}>
                {article.title}
              </span>
              <p style={{ margin: 0, fontSize: "15.5px", color: "var(--text-2)", maxWidth: "62ch" }}>
                {article.description}
              </p>
            </div>
            <span className="blog-row-meta">{article.publishedAt}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
