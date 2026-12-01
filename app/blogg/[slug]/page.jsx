import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES } from "../../../data/articles.js";
import { SITE_URL, SITE_NAME } from "../../../lib/data.js";
import Breadcrumbs from "../../../components/Breadcrumbs.jsx";
import { JsonLd } from "../../../components/Ui.jsx";

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/blogg/${article.slug}/`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `${SITE_URL}/blogg/${article.slug}/`,
      siteName: SITE_NAME,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: [
        {
          url: `${SITE_URL}${article.image || "/stada.png"}`,
          width: 800,
          height: 600,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: `${SITE_URL}${article.image || "/stada.png"}`,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blogg/${article.slug}/`,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="container" style={{ paddingTop: "8px", paddingBottom: "104px" }}>
        <div style={{ maxWidth: "68ch", margin: "0 auto" }}>
          <Breadcrumbs
            items={[
              { label: "Hem", href: "/" },
              { label: "Blogg", href: "/blogg/" },
              { label: article.title },
            ]}
          />

          <article>
            <header style={{ marginBottom: "40px" }}>
              <h1 className="h1-city" style={{ marginBottom: "20px" }}>
                {article.title}
              </h1>
              <div
                style={{
                  fontSize: "14.5px",
                  color: "var(--text-2)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
                <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>Av {article.author}</span>
              </div>
            </header>

            <div
              className="article-body"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <div style={{ marginTop: "56px", paddingTop: "28px", borderTop: "1px solid var(--grout)" }}>
              <Link
                href="/blogg/"
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "var(--ink)",
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                Tillbaka till alla artiklar
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
