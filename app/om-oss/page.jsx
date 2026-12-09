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
              Städtorget är en oberoende katalog över städfirmor i 45 städer och områden runt
              om i Sverige. Vårt mål är enkelt: att göra det lätt att hitta en seriös
              städfirma där du bor – utan formulär, mellanhänder eller dolda avgifter.
            </p>
            <p>
              För varje företag samlar vi uppgifter från offentliga källor, företagens
              egna webbplatser och Google: tjänster, omdömen, organisationsnummer,
              RUT-avdrag och kontaktuppgifter. Du kontaktar alltid städfirman direkt.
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
              Är du städfirma och vill synas bättre på Städtorget? Vi arbetar med utökade
              företagsprofiler. Kontakta oss på{" "}
              <a href="mailto:info@stadtorget.se">info@stadtorget.se</a>.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
