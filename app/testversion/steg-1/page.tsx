import Link from "next/link";
import { StepBar } from "../StepBar";

export default function Steg1Page() {
  return (
    <div className="tv-page">
      <StepBar />

      <div className="container">
        <div className="editorial">
          <div className="editorial-header">
            <span className="badge" style={{ background: "#2c4459", color: "#fff", border: "none" }}>Del 1 av 3 · Personlig epistemologi</span>
            <h1>Hur vet jag vad jag vet?</h1>
            <p>Innan vi kan diskutera vad ufoområdet betyder behöver vi stanna upp vid den mest grundläggande frågan: hur drar du själv gränsen mellan att anta, att tro och att veta?</p>
          </div>

          <div className="editorial-block">
            <h2>Varför allt börjar hos individen</h2>
            <p>När ett ämne utmanar vår invanda världsbild är det naturligt att leta efter facit utifrån. Men beslutet om när ny information når upp till nivån <em>"jag tror eller vet att det är sant"</em> är alltid personligt.</p>
            <p>De flesta av oss har sällan stannat upp och formulerat våra egna kriterier. I stället lutar vi oss rutinmässigt mot yttre auktoriteter – ofta utan att märka att vi har delegerat vårt eget tänkande.</p>
          </div>

          <div className="editorial-block">
            <h2>De fyra vanligaste filtren</h2>
            <p>Klicka i de kriterier som du själv brukar luta dig mot när du avgör om något är sant:</p>
            <label className="filter-item">
              <input type="checkbox" defaultChecked />
              <div><strong>"Det är vetenskapligt bevisat."</strong> – En viktig grund, men vetenskapen undersöker bara det som redan ryms inom etablerade forskningsprogram och anslag.</div>
            </label>
            <label className="filter-item">
              <input type="checkbox" />
              <div><strong>"Tidningarna skriver om det."</strong> – Medier speglar ofta det som är tryggt att rapportera, och avvaktar tills institutioner tar första steget.</div>
            </label>
            <label className="filter-item">
              <input type="checkbox" />
              <div><strong>"Myndigheterna bekräftar det."</strong> – Vad händer när myndigheter i ett land slutar ta emot rapporter, medan andra länder håller senatsförhör?</div>
            </label>
            <label className="filter-item">
              <input type="checkbox" />
              <div><strong>"En person i statlig tjänst har sagt det."</strong> – Titlar skapar tyngd, men samma statliga system kan ena dagen bekräfta och nästa dag dementera.</div>
            </label>
          </div>

          <div className="bridge-banner">
            <div>
              <strong>Nästa steg i triangeln</strong>
              <p>Om svaret för dig landar i att ufon – utifrån din definition – faktiskt existerar: vad händer då?</p>
            </div>
            <Link href="/testversion/steg-2" className="btn-primary">Gå vidare till steg 2 →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
