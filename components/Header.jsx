"use client";

import Link from "next/link";
import Logo from "./Logo.jsx";

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />

        <nav className="header-nav" aria-label="Huvudmeny">
          <Link className="header-link" href="/#tjanster">
            Tjänster
          </Link>
          <Link className="header-link" href="/#stader">
            Städer
          </Link>
          <Link className="header-link" href="/blogg/">
            Blogg
          </Link>
          <Link className="header-link" href="/om-oss/">
            Om oss
          </Link>
        </nav>

        <Link href="/#stader" className="header-cta">
          Hitta städfirma
        </Link>
      </div>

      <style>{`
        .site-header {
          max-width: var(--maxw);
          margin: 0 auto;
          padding: 22px var(--gutter);
          position: relative;
          z-index: 100;
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .header-link {
          color: var(--ink);
          font-size: 16px;
          font-weight: 500;
          line-height: 1;
          padding: 8px 0;
          transition: color 150ms ease;
        }

        .header-link:hover {
          text-decoration: underline;
          text-underline-offset: 6px;
          text-decoration-thickness: 2px;
        }

        .header-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 44px;
          padding: 12px 22px;
          border-radius: var(--r-pill);
          background: var(--ink);
          color: var(--white);
          font-size: 16px;
          font-weight: 600;
          line-height: 1;
          white-space: nowrap;
          transition: background-color 150ms ease, color 150ms ease;
        }

        .header-cta:hover {
          background: var(--sun);
          color: var(--ink);
        }

        @media (max-width: 760px) {
          .header-nav {
            display: none;
          }
          .header-cta {
            padding: 10px 18px;
            font-size: 15px;
          }
        }
      `}</style>
    </header>
  );
}
