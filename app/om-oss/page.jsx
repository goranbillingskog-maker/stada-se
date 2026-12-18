import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs.jsx";

export const metadata = {
  title: "Om oss",
  description:
    "Städtorget är en oberoende katalog över städfirmor i Sveriges största städer. Läs om hur vi samlar in och uppdaterar uppgifterna.",
  alternates: { canonical: "/om-oss/" },
};

export default function OmOssPage() {
  return (
    <section className="container" style={{ paddingTop: "8px", paddingBottom: "104px" }}>
      <div style={{ maxWidth: "68ch", margin: "0 auto" }}>
        <Breadcrumbs items={[{ label: "Hem", href: "/" }, { label: "Om oss" }]} />
        <article>
          <h1 className="h1-city" style={{ marginBottom: "28px" }}>
            Om Städtorget
          </h1>
          <div className="article-body">
            <p>
              Städtorget är en oberoende katalog över städfirmor i 45 städer och områden i
              Sverige. Här jämför du firmor, ser deras Google-betyg och kontaktar dem
              direkt – utan formulär, mellanhänder eller avgifter.
            </p>

            <h2>Vem står bakom Städtorget?</h2>
            <p>
              Städtorget drivs av{" "}
              <a href="https://billingskog.com" target="_blank" rel="noopener">
                Goran Billingskog
              </a>{" "}
              genom Gorito AB (org.nr 559333-0227) i Stockholm. Jag startade sajten för
              att det är svårt att få en samlad bild av vilka städfirmor som finns där
              man bor, och vad de faktiskt erbjuder.
            </p>

            <h2>Hur listorna fungerar</h2>
            <p>
              Ingen firma betalar för att synas eller för sin placering. Läs mer om var
              uppgifterna kommer ifrån och hur vi sorterar på sidan{" "}
              <Link href="/sa-fungerar-stadtorget/">Så fungerar Städtorget</Link>.
            </p>

            <h2>Hur aktuella är uppgifterna?</h2>
            <p>
              Varje företagsprofil visar när uppgifterna senast uppdaterades. Hittar du
              något som inte stämmer, eller driver du en städfirma som vill uppdatera
              eller avpublicera sin profil? Hör av dig till{" "}
              <a href="mailto:info@stadtorget.se">info@stadtorget.se</a>{" "}
              så åtgärdar vi det omgående.
            </p>

            <h2>För städfirmor</h2>
            <p style={{ marginBottom: 0 }}>
              Driver du en städfirma? Du kan uppdatera din profil gratis med priser,
              tjänster och områden. Mejla{" "}
              <a href="mailto:info@stadtorget.se">info@stadtorget.se</a>{" "}
              med företagets namn och organisationsnummer.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
