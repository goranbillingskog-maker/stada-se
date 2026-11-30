"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

const STOP_WORDS = new Set([
  "foretag", "stadforetag", "stadfirma", "stadfirmor", "stadbolag",
  "stad", "stadning", "stadare", "pa", "i", "hos", "till", "om", "en", "ett", "av", "och"
]);

export default function Search({ centered = false }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(null);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  async function loadIndex() {
    if (index) return;
    try {
      const res = await fetch("/api/search-index/?v=20260922c", { cache: "no-cache" });
      if (!res.ok) throw new Error("Kunde inte ladda sökindex");
      setIndex(await res.json());
    } catch {
      try {
        const fallback = await fetch("/api/search-index/");
        setIndex(await fallback.json());
      } catch {
        setIndex({ cities: [], companies: [] });
      }
    }
  }

  useEffect(() => {
    loadIndex();
  }, []);

  useEffect(() => {
    function onClickOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const rawQ = query.trim();
  const normQ = normalizeText(rawQ);

  let cityHits = [];
  let companyHits = [];

  if (index && normQ.length >= 2) {
    cityHits = index.cities
      .filter((c) => {
        const name = normalizeText(c.name);
        const slug = normalizeText(c.slug);
        return name.includes(normQ) || slug.includes(normQ);
      })
      .slice(0, 4);

    companyHits = index.companies
      .filter((c) => {
        const name = normalizeText(c.name);
        const city = normalizeText(c.city);
        const citySlug = normalizeText(c.citySlug);
        const area = normalizeText(c.area);
        return name.includes(normQ) || city.includes(normQ) || citySlug.includes(normQ) || area.includes(normQ);
      })
      .slice(0, 8);

    if (cityHits.length === 0 || companyHits.length === 0) {
      const tokens = normQ.split(/[\s,.-]+/).filter((t) => t && !STOP_WORDS.has(t));
      const searchTokens = tokens.length > 0 ? tokens : [normQ];

      if (cityHits.length === 0) {
        cityHits = index.cities
          .filter((c) => {
            const name = normalizeText(c.name);
            const slug = normalizeText(c.slug);
            return searchTokens.some((t) => name.includes(t) || slug.includes(t));
          })
          .slice(0, 4);
      }

      if (companyHits.length === 0) {
        companyHits = index.companies
          .filter((c) => {
            const name = normalizeText(c.name);
            const city = normalizeText(c.city);
            const citySlug = normalizeText(c.citySlug);
            const area = normalizeText(c.area);
            return searchTokens.every(
              (t) => name.includes(t) || city.includes(t) || citySlug.includes(t) || area.includes(t)
            );
          })
          .slice(0, 8);
      }
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (cityHits.length > 0) {
      setOpen(false);
      router.push(`/${cityHits[0].slug}/`);
    } else if (companyHits.length > 0) {
      setOpen(false);
      router.push(`/${companyHits[0].citySlug}/${companyHits[0].slug}/`);
    } else if (normQ.length >= 2) {
      const elem = document.getElementById("stader");
      if (elem) elem.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div
      className="search-wrap"
      style={{
        position: "relative",
        maxWidth: "560px",
        width: "100%",
        margin: centered ? "0 auto" : undefined,
        textAlign: "left",
      }}
      ref={wrapRef}
    >
      <form onSubmit={handleSubmit}>
        <label
          htmlFor="search-stad"
          style={{
            display: "block",
            paddingLeft: "20px",
            marginBottom: "8px",
            fontSize: "14.5px",
            fontWeight: 600,
            color: "var(--ink)",
          }}
        >
          Din stad
        </label>

        <div className="search-pill">
          <input
            id="search-stad"
            type="text"
            placeholder="Till exempel Uppsala"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              loadIndex();
            }}
            onFocus={() => {
              setOpen(true);
              loadIndex();
            }}
            className="search-input"
            autoComplete="off"
          />
          <button type="submit" className="btn btn--sun search-btn">
            Visa städfirmor
          </button>
        </div>
      </form>

      {open && rawQ.length >= 2 && (
        <div className="search-dropdown">
          {cityHits.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              onClick={() => setOpen(false)}
              className="search-hit"
            >
              <span style={{ fontSize: "17px", fontWeight: 600 }}>{c.name}</span>
              <span style={{ fontSize: "13.5px", color: "var(--text-2)" }}>
                {c.count} städfirmor
              </span>
            </Link>
          ))}

          {companyHits.map((c) => (
            <Link
              key={`${c.citySlug}/${c.slug}`}
              href={`/${c.citySlug}/${c.slug}/`}
              onClick={() => setOpen(false)}
              className="search-hit"
            >
              <span style={{ fontWeight: 600, fontSize: "15.5px" }}>{c.name}</span>
              <span style={{ fontSize: "13.5px", color: "var(--text-2)" }}>
                {c.city}
              </span>
            </Link>
          ))}

          {!cityHits.length && !companyHits.length && (
            <div
              style={{
                padding: "16px",
                background: "var(--white)",
                borderRadius: "var(--r-tile)",
                color: "var(--text-2)",
                fontSize: "14.5px",
                textAlign: "center",
              }}
            >
              {index ? "Inga träffar – prova ett annat ord." : "Laddar städer och firmor…"}
            </div>
          )}
        </div>
      )}

      <style>{`
        .search-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px;
          background: var(--white);
          border: 2px solid var(--ink);
          border-radius: var(--r-pill);
        }

        .search-input {
          flex: 1 1 auto;
          min-width: 0;
          height: 52px;
          padding: 0 18px;
          border: 0;
          background: transparent;
          font: inherit;
          font-size: 17px;
          color: var(--ink);
          border-radius: var(--r-pill);
        }

        .search-input::placeholder {
          color: var(--text-2);
          opacity: 0.75;
        }

        .search-btn {
          height: 52px;
          flex: none;
        }

        .search-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          background: var(--grout);
          padding: 8px;
          border-radius: var(--r-card);
          border: 2px solid var(--ink);
          z-index: 100;
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 360px;
          overflow-y: auto;
        }

        .search-hit {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 16px;
          background: var(--white);
          border-radius: var(--r-tile);
          color: var(--ink);
          transition: background-color 150ms ease;
        }

        .search-hit:hover {
          background: var(--sun);
        }

        @media (max-width: 520px) {
          .search-pill {
            flex-direction: column;
            align-items: stretch;
            border-radius: var(--r-card);
            padding: 8px;
          }
          .search-input {
            height: 46px;
            padding: 0 12px;
          }
          .search-btn {
            width: 100%;
            height: 48px;
          }
        }
      `}</style>
    </div>
  );
}
