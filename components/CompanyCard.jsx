import Link from "next/link";
import FirmLogo from "./FirmLogo.jsx";
import RatingBadge from "./RatingBadge.jsx";
import Tag from "./Tag.jsx";
import { formatCompanyLocation } from "../lib/data.js";

export default function CompanyCard({ company, headingLevel = "h3", hideRut = false }) {
  const H = headingLevel;
  const href = `/${company.citySlug}/${company.slug}/`;
  const locationText = company.address
    ? `${company.address}, ${formatCompanyLocation(company)}`
    : formatCompanyLocation(company);

  return (
    <article className="firm-card">
      <div>
        <div className="firm-card-top">
          <FirmLogo company={company} variant="list" />

          <div className="firm-card-info">
            <H className="firm-card-name">
              <Link href={href} className="firm-card-link">
                {company.name}
              </Link>
            </H>
            {locationText && (
              <p className="firm-card-address">{locationText}</p>
            )}
          </div>

          {company.rating ? (
            <div className="firm-card-rating">
              <RatingBadge rating={company.rating} size="card" />
              {company.reviews ? (
                <span className="firm-card-reviews">
                  {company.reviews.toLocaleString("sv-SE")} omdömen
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {(company.rutAvdrag === "Ja" && !hideRut) ||
        company.garanti ||
        company.flytthjalp ||
        (company.services && company.services.length > 0) ? (
          <ul className="firm-card-tags" style={{ marginTop: "16px" }}>
            {company.rutAvdrag === "Ja" && !hideRut && (
              <li>
                <Tag isRut>RUT-avdrag</Tag>
              </li>
            )}
            {company.garanti && (
              <li>
                <Tag style={{ background: "var(--water)", color: "var(--ink)" }}>Garanti</Tag>
              </li>
            )}
            {company.flytthjalp &&
              !(company.services || []).some((s) => /flytthjälp/i.test(s)) && (
                <li>
                  <Tag>Flytthjälp</Tag>
                </li>
              )}
            {company.services &&
              company.services.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
          </ul>
        ) : null}

        {company.notice ? (
          <p
            style={{
              margin: "12px 0 0",
              padding: "8px 12px",
              background: "var(--pale)",
              borderRadius: "var(--r-tile)",
              fontSize: "14px",
              color: "var(--ink)",
            }}
          >
            {company.notice}
          </p>
        ) : null}
      </div>

      {company.phone ? (
        <div className="firm-card-actions">
          <a
            className="btn btn--secondary btn--sm"
            href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}
          >
            Ring {company.phone}
          </a>
        </div>
      ) : null}
    </article>
  );
}
