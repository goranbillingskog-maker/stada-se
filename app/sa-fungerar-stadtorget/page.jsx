import Breadcrumbs from "../../components/Breadcrumbs.jsx";
import { JsonLd } from "../../components/Ui.jsx";
import { SITE_URL } from "../../lib/data.js";

export const metadata = {
  title: {
    absolute: "Så fungerar Städtorget – så samlar och sorterar vi städfirmor",
  },
  description:
    "Läs var uppgifterna om städfirmorna kommer ifrån, hur listorna sorteras och varför ingen firma kan betala för en bättre placering.",
  alternates: { canonical: "/sa-fungerar-stadtorget/" },
};

export default function SaFungerarStadtorgetPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Hem", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Så fungerar Städtorget",
        item: `${SITE_URL}/sa-fungerar-stadtorget/`,
      },
    ],
  };

  return (
    <section className="container" style={{ paddingTop: "8px", paddingBottom: "104px" }}>
      <JsonLd data={breadcrumbJsonLd} />
      <div style={{ maxWidth: "68ch", margin: "0 auto" }}>
        <Breadcrumbs
          items={[
            { label: "Hem", href: "/" },
            { label: "Så fungerar Städtorget" },
          ]}
        />
        <article>
          <h1 className="h1-city" style={{ marginBottom: "28px" }}>
            Så fungerar Städtorget
          </h1>
          <div className="article-body">
            <p>
              Städtorget samlar städfirmor stad för stad, så att du snabbt kan jämföra
              dem och kontakta dem direkt. Den här sidan förklarar var uppgifterna
              kommer ifrån, hur listorna sorteras och vad vi inte gör.
            </p>

            <h2>Var kommer uppgifterna ifrån?</h2>
            <p>
              Vi hämtar uppgifter från offentliga källor (som företagsregister),
              företagens egna webbplatser och deras Google-företagsprofiler. Betyg och
              antal omdömen kommer från Google. Varje företagsprofil visar när
              uppgifterna senast uppdaterades.
            </p>

            <h2>Vilka firmor finns med?</h2>
            <p>
              Vi listar städfirmor som är verksamma i orten och har ett registrerat
              företag. Vi granskar inte firmornas arbete, försäkringar eller avtal.
              Kontrollera därför alltid själv innan du anlitar någon – se checklistan
              nedan.
            </p>

            <h2>Hur sorteras listorna?</h2>
            <p>
              På stadssidorna sorteras firmorna efter Google-betyg, med högst betyg
              först. Vid lika betyg hamnar firman med flest Google-omdömen först. Firmor
              som saknar Google-betyg visas längst ner i listan. Det finns inget krav på
              ett minsta antal omdömen för att finnas med på en stadssida.
            </p>
            <p>
              Under &rdquo;Högst betyg just nu&rdquo; på startsidan visas de 5 firmor i
              Sverige som har högst Google-betyg och minst 10 Google-omdömen. Vid lika
              betyg hamnar firman med flest omdömen först.
            </p>

            <h2>Betalar firmorna för att synas?</h2>
            <p>
              Nej. Ingen firma betalar för att finnas med eller för sin placering. Om vi
              i framtiden erbjuder annonsplatser kommer de alltid att vara tydligt
              märkta &rdquo;Annons&rdquo;, och de påverkar inte ordningen i den vanliga
              listan.
            </p>

            <h2>Checklista innan du anlitar en städfirma</h2>
            <ul>
              <li>
                Kontrollera att firman har F-skatt. Det kan du göra gratis hos
                Skatteverket.
              </li>
              <li>
                Fråga om ansvarsförsäkring som täcker skador i ditt hem.
              </li>
              <li>
                Fråga om kollektivavtal om det är viktigt för dig.
              </li>
              <li>
                Be om skriftlig offert från minst två firmor.
              </li>
              <li>
                Se till att RUT-avdraget dras direkt på fakturan.
              </li>
            </ul>

            <h2>Hittar du fel?</h2>
            <p style={{ marginBottom: 0 }}>
              Mejla{" "}
              <a href="mailto:info@stadtorget.se">info@stadtorget.se</a>. Vi rättar
              eller tar bort uppgifter så snart vi kan, oftast inom några dagar.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
