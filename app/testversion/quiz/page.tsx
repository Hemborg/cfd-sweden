import { StepBar } from "../StepBar";

export const metadata = {
  title: "Quiz – CfD Sweden",
  description: "Fallet Westall 1966: vittnesmål, nyckeldata, föreslagna förklaringar och källor.",
};

const sources = [
  {
    href: "https://en.wikipedia.org/wiki/Westall_UFO",
    label: "Wikipedia (engelska): Westall UFO",
  },
  {
    href: "https://blogs.slv.vic.gov.au/our-stories/strange-lights-in-the-sky-the-westall-ufo-event-1966/",
    label: "State Library Victoria: Strange lights in the sky – The Westall UFO event, 1966",
  },
];

export default function QuizPage() {
  return (
    <div className="tv-page">
      <StepBar />

      <div className="container">
        <div className="editorial">
          <div className="editorial-header">
            <span className="badge" style={{ background: "#2c4459", color: "#fff", border: "none" }}>Australien · 6 april 1966</span>
            <h1>Westall 1966</h1>
            <p>Den 6 april 1966 såg elever och en eller flera lärare vid Westall High School i Melbourne ett runt, silvergrått föremål gå ned mot ett närliggande grönområde och sedan lyfta igen.</p>
          </div>

          <div className="editorial-block">
            <h2>Sammanfattning</h2>
            <p>På förmiddagen, strax före rasten, såg elever vid skolan i Clayton South, Victoria, ett föremål som beskrivits som runt med en kupol på toppen och vitt, grått eller silverfärgat. Det rörde sig mot The Grange, ett öppet område söder om skolan, och gick ned bakom en trädrad. Vissa vittnen uppger att det landade, andra att det svävade, och det har berättats att det sedan lyfte igen.</p>
            <p>I vissa redogörelser följdes föremålet av fem oidentifierade flygplan. Efteråt beskrevs cirklar av nedtryckt eller bränt gräs på platsen, mellan en och tre enligt olika uppgifter.</p>
            <p>Läraren Andrew Greenwood intervjuades om händelsen i Dandenong Journal den 21 april 1966. Enligt vittnesuppgifter uppmanade män i kostym vittnen att inte prata om detaljerna. Flygvapenpersonal besökte fältet den 9 april men rapporterade inget av intresse.</p>
          </div>

          <div className="editorial-block">
            <h2>Nyckeldata</h2>
            <dl className="facts">
              <div><dt>Datum</dt><dd>6 april 1966, på förmiddagen</dd></div>
              <div><dt>Plats</dt><dd>Westall High School, Clayton South, Melbourne</dd></div>
              <div><dt>Antal vittnen</dt><dd>Uppgifterna varierar, från omkring 100 till över 300</dd></div>
              <div><dt>Spår</dt><dd>Nedtryckt eller bränt gräs vid The Grange</dd></div>
              <div><dt>Myndigheter</dt><dd>Flygvapenpersonal besökte platsen 9 april</dd></div>
              <div><dt>Samtida förklaring</dt><dd>The Age: möjligen en väderballong</dd></div>
            </dl>
          </div>

          <div className="editorial-block">
            <h2>Varför fallet fortfarande diskuteras</h2>
            <p>Många såg samma sak i dagsljus, i en skolmiljö och inte som ensamma observatörer. Samtidigt skiljer sig redogörelserna åt om hur många vittnena var, vad som hände på marken och hur föremålet rörde sig.</p>
            <p>Flera förklaringar har föreslagits. Tidningen The Age skrev dagen efter att det kan ha varit en väderballong. Senare har bland annat en bortflugen forskningsballong (HIBAL) och minnesfel som sprids mellan vittnen förts fram. Ingen förklaring är allmänt accepterad bland dem som följt fallet.</p>
          </div>

          <div className="editorial-block">
            <h2>Källor</h2>
            <ul>
              {sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
