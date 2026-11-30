/* eslint-disable */
// Quiz logic from the original uapquiz.html. Call after the markup is in the DOM; returns a cleanup function.
export function startQuiz() {
const controller = new AbortController();
/* ===================== DATA ===================== */

const questions = [
  {id:'f0',scoring:'type',
   text:'När du ska bilda dig en uppfattning om något du inte upplevt själv — hur avgör du om det stämmer?',
   subtitle:'Välj det alternativ som bäst beskriver dig',
   options:[
     {emoji:'🔬',text:'Jag vill ha mätbar, reproducerbar data — helst peer-reviewed',value:'empiriker'},
     {emoji:'🏛️',text:'Jag utgår från vad etablerade institutioner säger — militär, myndighet, akademi',value:'institutionalist'},
     {emoji:'👥',text:'Jag väger trovärdiga vittnesmål — särskilt om de är oberoende och många',value:'testimonalist'},
     {emoji:'🧩',text:'Jag letar efter mönster — när tillräckligt många svaga signaler pekar åt samma håll',value:'monster'},
     {emoji:'🧘',text:'Jag litar på intuition och inre känsla lika mycket som yttre bevis',value:'intuitiv'},
   ]},
  {id:'f1',scoring:'points',text:'Hur beskriver du din inställning till UAP och oförklarade luftfenomen idag?',subtitle:'',
   options:[
     {text:'Helt påhittat — folk lurar sig själva eller felidentifierar vanliga fenomen',points:0},
     {text:'Troligen naturfenomen eller hemlig mänsklig teknik',points:1},
     {text:'Öppen men osäker — bevisen räcker inte riktigt ännu',points:2},
     {text:'Övertygad om att något ovanmänskligt pågår — frågan är vad',points:3},
   ]},
  {id:'f2',scoring:'points',text:'Vad påverkar din uppfattning när du utvärderar ett UAP-påstående?',subtitle:'Välj det som väger tyngst för dig',
   options:[
     {text:'Officiell bekräftelse — myndigheter, militär eller domstol uttalar sig',points:1},
     {text:'Direktupplevelse — mitt eget eller någon jag personligen litar på',points:2},
     {text:'Vetenskaplig dokumentation — mätdata, instrument, replikerbara resultat',points:1},
     {text:'Konvergens — många oberoende berättelser som pekar åt samma håll',points:2},
     {text:'Ingenting förändrar en välgrundad uppfattning nämnvärt',points:0},
   ]},
  {id:'f3',scoring:'points',text:'Hur ser du på möjligheten att militär och myndigheter håller information om UAP hemlig?',subtitle:'',
   options:[
     {text:'Omöjligt — hemligheter av den storleken läcker alltid. 80 år är för länge.',points:0},
     {text:'Det händer, men en heltäckande UAP-mörkläggning verkar överdrivet',points:1},
     {text:'Senatsförhören i USA och liknande processer i Frankrike och Brasilien talar sitt tydliga språk',points:2},
   ]},
  {id:'f4',scoring:'points',text:'Var du medveten om att militärer i mer än tio länder — oberoende av varandra — har rapporterat UAP-incidenter?',subtitle:'',
   options:[
     {text:'Nej, jag trodde det framförallt var ett amerikanskt fenomen',points:1},
     {text:'Ja, men det kan förklaras av masspsykos eller kulturellt spridda berättelser',points:0},
     {text:'Ja, och just det oberoende gör det svårare att avfärda som kollektiv inbillning',points:2},
   ]},
  {id:'f5',scoring:'points',text:'Vad tänker du om fall med dokumenterade fysiska spår — uppmätt strålning på landningsplatser, störd elektronik, biologiska skador hos vittnen eller oförklarliga objekt på astronomifotografier?',subtitle:'',
   options:[
     {text:'Kan alltid vara förfalskningar, kamerafel, mätfel eller okända naturfenomen',points:0},
     {text:'Intressant men fortfarande otillräcklig bevisning isolerat sett',points:1},
     {text:'Den typen av oberoende fysisk dokumentation är svår att avfärda samlat',points:2},
   ]},
  {id:'f6',scoring:'points',text:'Hur ställer du dig till berättelser om telepati, channeling eller direktkontakt — som Bashar (USA), Ambres/Sture Johansson (Sverige) eller John Dees enochiska kontakter (1500-talet)?',subtitle:'',
   options:[
     {text:'Uppenbart pseudovetenskap eller självbedrägeri',points:0},
     {text:'Fascinerande som psykologiskt och kulturellt fenomen, oavsett faktisk källa',points:1},
     {text:'Kan vara kommunikationsformer vi ännu inte har ramverk för att förstå',points:2},
   ]},
];

const diagnoses=[
  {range:[0,2],icon:'🔭',label:'Den rationella skeptikern',desc:'Du kräver solid bevisning och tillämpar Occams rakkniv konsekvent. Det är ett korrekt vetenskapligt förhållningssätt — och faktiskt precis vad de robustaste UAP-fallen utmanar. De bästa fallen välkomnar just din typ av granskning.'},
  {range:[3,5],icon:'🧬',label:'Den vetenskapliga agnostikern',desc:'Du är öppen men kräver mer. Du söker oberoende verifiering och peer-reviewed underlag innan du uppdaterar din världsbild. Det finns ett växande antal fall med precis den typen av dokumentation.'},
  {range:[6,8],icon:'📡',label:'Den militärt övertygade',desc:'Pentagon-rapporter, senatsförhör och militärpiloters vittnesmål räcker som underlag för dig. Du noterar att institutioner gradvis förändrar sin officiella hållning — och tolkar det som att sanningen håller på att tränga fram.'},
  {range:[9,10],icon:'🌍',label:'Den globala utredaren',desc:'Du ser mönster som korsar kulturer, länder och decennier. Att fenomenet rapporterats oberoende av varandra i Iran, Japan, Brasilien, Zimbabwe och Sverige väger tungt för dig.'},
  {range:[11,13],icon:'🧘',label:'Den medvetna kontaktsökaren',desc:'Du inkluderar icke-fysiska kommunikationsformer i din undersökning och är öppen för att UAP-fenomenet kan ha dimensioner som det vetenskapliga paradigmet ännu inte kan rymma.'},
];

const typeLabels={
  empiriker:       {label:'Empiriker',         emoji:'🔬'},
  institutionalist:{label:'Institutionalist',  emoji:'🏛️'},
  testimonalist:   {label:'Testimonalist',     emoji:'👥'},
  monster:         {label:'Mönsterigenkännare',emoji:'🧩'},
  intuitiv:        {label:'Intuitiv',          emoji:'🧘'},
};

const events=[
  {id:'hessdalen',name:'Hessdalen-fenomenet',country:'Norge',flag:'🇳🇴',year:'1981–',
   desc:'Okända ljusfenomen i Hessdalen-dalen har mätts systematiskt sedan 1984 av Project Hessdalen. Ljusen är verkliga och mätbara; orsaken saknar fortfarande vetenskaplig konsensus.',
   why:'Peer-reviewed forskning, replikerbara mätningar, ingen vedertagen förklaring.',
   types:['empiriker','monster'],min:0,
   links:[{label:'Project Hessdalen — rapportarkiv',url:'https://old.hessdalen.org/reports/'},{label:'Vetenskapliga artiklar (peer-reviewed)',url:'https://hessdalen.org/papers'}]},
  {id:'nimitz',name:'USS Nimitz / Tic Tac',country:'USA',flag:'🇺🇸',year:'2004',
   desc:'Piloter från USS Nimitz filmade ett vitt ovalformigt objekt som rörde sig på sätt som trotsar kända fysiklagar. Tre separata sensorsystem registrerade objektet samtidigt.',
   why:'Sensor-fusion från militär utrustning, frigivna officiellt av Pentagon 2017.',
   types:['empiriker','institutionalist'],min:0,
   links:[{label:'DoD pressrelease — officiell frigivning av UAP-video',url:'https://www.defense.gov/News/Releases/Release/Article/2165713/department-of-defense-releases-three-short-videos-of-unidentified-aerial-phenomena/'},{label:'AARO — All-domain Anomaly Resolution Office',url:'https://www.aaro.mil/'}]},
  {id:'dronare',name:'UAP-drönarvågen',country:'USA',flag:'🇺🇸',year:'2024',
   desc:'Under hösten 2024 rapporterades hundratals okända farkoster över New Jersey och flera amerikanska militärbaser. FBI öppnade utredning. Ingen officiell förklaring har presenterats.',
   why:'Nutida, radar-bekräftat, FBI-utredning aktiv — inga enkla förklaringar presenterade.',
   types:['empiriker','institutionalist','monster'],min:0,
   links:[{label:'AARO — UAP-rapportering och incidentregister',url:'https://www.aaro.mil/'},{label:'Senate Armed Services Committee — UAP-utfrågning 2024',url:'https://www.armed-services.senate.gov/hearings/to-receive-testimony-on-unidentified-aerial-phenomena'}]},
  {id:'belgien',name:'Belgiens UFO-våg',country:'Belgien',flag:'🇧🇪',year:'1989–90',
   desc:'Under 18 månader rapporterade över 13 000 vittnen triangelformiga objekt. NATO:s F-16:or scramblades och fick radarkontakt — men objekten accelererade till hastigheter inga kända flygplan kan uppnå.',
   why:'NATO-radar, militärrapporter, 13 000+ vittnen, belgisk statsminister erkände fenomenet.',
   types:['empiriker','institutionalist','monster'],min:2,
   links:[{label:'Wikipedia — Belgian UFO wave (radar och F-16-dokumentation)',url:'https://en.wikipedia.org/wiki/Belgian_UFO_wave'},{label:'NARCAP — UAP och flygsäkerhet',url:'https://www.narcap.org/uap-studies'}]},
  {id:'tehran',name:'Tehran F-4-incidenten',country:'Iran',flag:'🇮🇷',year:'1976',
   desc:'Iransk militär scramble av F-4 Phantom mot ett okänt objekt. Varje gång piloten försökte låsa in vapensystem slutade elektroniken fungera.',
   why:'DIA-rapport avklassificerad, elektronisk störning av militärjet är svår att bortförklara.',
   types:['empiriker','institutionalist'],min:2,
   links:[{label:'The Black Vault — avklassificerad DIA- och NSA-rapport',url:'https://www.theblackvault.com/documentarchive/the-1976-iran-incident-ufo-encounter-over-tehran-iran/'},{label:'NARCAP — UAP och flygsäkerhet',url:'https://www.narcap.org/uap-studies'}]},
  {id:'jal',name:'JAL 1628',country:'Japan · Alaska',flag:'🇯🇵',year:'1986',
   desc:'Kapten Terauchi rapporterade ett massivt objekt som följde hans Boeing 747 under 50 minuter. FAA bekräftade radarkontakt.',
   why:'FAA-utredning, oberoende radarkontakt, erfaren pilot med militär bakgrund.',
   types:['institutionalist','testimonalist'],min:2,
   links:[{label:'Internet Archive — FAA:s originalhandlingar (JAL 1628)',url:'https://archive.org/details/jal1628'},{label:'NARCAP — internationella fallrapporter',url:'https://www.narcap.org/international-reports'}]},
  {id:'rendlesham',name:'Rendlesham Forest',country:'Storbritannien',flag:'🇬🇧',year:'1980',
   desc:'Militärer vid RAF Bentwaters vittnade om ett lysande objekt under tre nätter. Strålningsnivåer uppmättes vid landningsplatsen. Lt Col Charles Halt rapporterade officiellt.',
   why:'Officiell militärrapport (Halt-memorandumet), uppmätt strålning, flera oberoende officersvittnen.',
   types:['institutionalist','testimonalist','empiriker'],min:3,
   links:[{label:'UK National Archives — UFO-handlingar (inkl. Rendlesham)',url:'https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/postwar/ufo-reports/'},{label:'The Black Vault — DEFE 24-2094 (avklassificerade brittiska handlingar)',url:'https://documents.theblackvault.com/documents/ufos/UK/defe-24-2094-1.pdf'}]},
  {id:'ariel',name:'Ariel School, Ruwa',country:'Zimbabwe',flag:'🇿🇼',year:'1994',
   desc:'62 barn vittnade om en landning och kontakt med varelse. Berättelserna var konsistenta och oberoende — var och en ritade vad de sett utan kommunikation med varandra.',
   why:'62 oberoende barn med konsistenta detaljer, utredning av John Mack (Harvard).',
   types:['testimonalist','monster'],min:3,
   links:[{label:'John Mack Institute — Ariel Phenomenon-dokumentären (2022)',url:'http://johnemackinstitute.org/2022/05/ariel-phenomenon-worth-every-second-of-the-wait/'},{label:'John Mack Institute — audio/video-arkiv',url:'https://johnemackinstitute.org/audiovideo/'}]},
  {id:'westall',name:'Westall 1966',country:'Australien',flag:'🇦🇺',year:'1966',
   desc:'Elever och lärare vid Westall High School såg ett runt, silvergrått objekt gå ned mot ett grönområde och lyfta igen. Uppgifterna om antalet vittnen varierar.',
   why:'Många vittnen i dagsljus; flera förklaringar har föreslagits.',
   types:['testimonalist','monster'],min:3,
   links:[{label:'Wikipedia — Westall UFO incident',url:'https://en.wikipedia.org/wiki/Westall_UFO'},{label:'State Library Victoria — Strange lights in the sky (1966)',url:'https://blogs.slv.vic.gov.au/our-stories/strange-lights-in-the-sky-the-westall-ufo-event-1966/'}]},
  {id:'varghinha',name:'Varghinha-incidenten',country:'Brasilien',flag:'🇧🇷',year:'1996',
   desc:'Flera civila vittnade om ett skadat utomjordiskt väsen. Brasiliansk militär kallades in och vittnen rapporterade att varelsen transporterades bort.',
   why:'Multipla oberoende vittnen, militärt ingripande bekräftat, officiell tystnad fortfarande.',
   types:['testimonalist','institutionalist','monster'],min:4,
   links:[{label:'Wikipedia — Varginha incident',url:'https://en.wikipedia.org/wiki/Varginha_incident'},{label:'UAPedia — Varghinha 1996 (fallanalys)',url:'https://www.uapedia.ai/wiki/varginha-incident-1996/'}]},
  {id:'walton',name:'Travis Walton',country:'USA',flag:'🇺🇸',year:'1975',
   desc:'Skogsarbetaren Travis Walton försvann under fem dagar. Sex kollegor godkändes i polygrafer. Walton beskriver detaljerat en upplevelse ombord.',
   why:'Sex vittnen godkände polygrafer, försvinnandet polisanmält och verifierat.',
   types:['testimonalist','intuitiv'],min:5,
   links:[{label:'Wikipedia — Travis Walton incident',url:'https://en.wikipedia.org/wiki/Travis_Walton_incident'},{label:'UFO Evidence — originaldokumentation och fallanalys',url:'http://www.ufoevidence.org/cases/case242.htm'}]},
  {id:'colares',name:'Colares-incidenten',country:'Brasilien',flag:'🇧🇷',year:'1977',
   desc:'Invånare på ön Colares rapporterade strålskador från okända objekt. Brasiliansk militär dokumenterade i Operation Prato — delvis avklassificerades 2000.',
   why:'Militär dokumentation, biologiska skador, avklassificerade bilder från Operation Prato.',
   types:['empiriker','institutionalist','monster'],min:5,
   links:[{label:'Wikipedia — Operação Prato (militärutredningen)',url:'https://en.wikipedia.org/wiki/Opera%C3%A7%C3%A3o_Prato'},{label:'UAPedia — Colares 1977–78 (fallanalys)',url:'https://www.uapedia.ai/wiki/colares-1977-to-1978-from-uap-flap-to-military-investigation-and-filled-hospital-beds/'}]},
  {id:'ambres',name:'Ambres — Sture Johansson',country:'Sverige',flag:'🇸🇪',year:'1972–90-tal',
   desc:'Sture Johansson kanaliserade en entitet kallad Ambres med ett kosmologiskt budskap. Fenomenet nådde bred publik i Sverige och är strukturellt likartat med moderna kontaktberättelser.',
   why:'Intern konsistens i budskapet, brett genomslag i Sverige, paralleller med Seth och Bashar.',
   types:['intuitiv'],min:6,
   links:[{label:'AFU — Archives for the Unexplained, Norrköping',url:'https://www.afu.se/'},{label:'Kungliga Biblioteket — sök Ambres i Libris',url:'https://libris.kb.se/'}]},
  {id:'bashar',name:'Bashar — Darryl Anka',country:'USA',flag:'🇺🇸',year:'1983–',
   desc:'Darryl Anka har sedan 1983 kanaliserat en entitet kallad Bashar. Budskapen innehåller kosmologiska påståenden med intern konsistens som fascinerat även skeptiker.',
   why:'Intern konsistens under 40+ år, strukturlikhet med historiska kontaktfall.',
   types:['intuitiv','monster'],min:8,
   links:[{label:'Bashar.org — om Darryl Anka',url:'https://www.bashar.org/darryl-anka'},{label:'Bashar.org — sessioner och events',url:'https://www.bashar.org/private-sessions'}]},
  {id:'dee',name:'Enochiska kontakterna — John Dee',country:'England',flag:'🏴󠁧󠁢󠁥󠁮󠁧󠁿',year:'1582–89',
   desc:'Elizabeths hovastronom John Dee tog emot ett komplett språksystem via kristallskådning. Systemet är internt konsistent och strukturellt likt moderna kontaktrapporter 400 år senare.',
   why:'Historisk djup, intern konsistens, strukturell koppling till moderna fall utan möjlig kulturell länk.',
   types:['intuitiv','monster'],min:9,
   links:[{label:'British Library — Sloane MS 3188 (John Dees änglakontakter)',url:'https://searcharchives.bl.uk/catalog/040-002115572'},{label:'Hermetic Library — The John Dee Publication Project',url:'https://hermetic.com/jdpp/index'}]},
];

/* ===================== MATRIX CONSTANTS ===================== */
const TYPE_ORDER = ['empiriker','institutionalist','testimonalist','monster','intuitiv'];
const TYPE_SHORT  = ['Emp.','Inst.','Test.','Mön.','Int.'];
const LEVEL_SHORT = ['Skeptiker','Agnostiker','Militärt','Globalt','Kontakt'];
const SCORE_ROWS  = [0, 3, 6, 9, 11]; // min score for each row

function scoreToRow(min) {
  if (min <= 2)  return 0;
  if (min <= 5)  return 1;
  if (min <= 8)  return 2;
  if (min <= 10) return 3;
  return 4;
}
function scoreToCurrentRow(score) {
  if (score >= 11) return 4;
  if (score >= 9)  return 3;
  if (score >= 6)  return 2;
  if (score >= 3)  return 1;
  return 0;
}

/* ===================== STATE ===================== */
let stopRadarFn = null;
let advanceTimer = null;
let state = {q:0, truthType:null, score:0, answers:[]};

/* ===================== RADAR ===================== */
function startRadar() {
  const canvas = document.getElementById('radar-canvas');
  if (!canvas) return null;
  const ctx = canvas.getContext('2d');
  const W=canvas.width, H=canvas.height, cx=W/2, cy=H/2, r=W/2-3;
  let angle=0, raf;
  const blips = Array.from({length:6},()=>{
    const a=Math.random()*Math.PI*2, d=(0.25+Math.random()*0.65)*r;
    return {x:cx+Math.cos(a)*d, y:cy+Math.sin(a)*d, a, alpha:0};
  });
  function draw(){
    const cs=getComputedStyle(canvas);
    const accent=cs.getPropertyValue('--accent').trim()||'#E8A83E';
    const surf=cs.getPropertyValue('--surface').trim()||'#0F1426';
    const muted=cs.getPropertyValue('--text-muted').trim()||'#6A7D9A';
    const border=cs.getPropertyValue('--border').trim()||'#1E2D47';
    ctx.clearRect(0,0,W,H);
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fillStyle=surf;ctx.fill();
    ctx.globalAlpha=0.18;ctx.strokeStyle=muted;ctx.lineWidth=0.5;
    [0.35,0.67,1].forEach(s=>{ctx.beginPath();ctx.arc(cx,cy,r*s,0,Math.PI*2);ctx.stroke();});
    ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx,cy+r);ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx-r,cy);ctx.lineTo(cx+r,cy);ctx.stroke();
    ctx.globalAlpha=1;
    const trail=Math.PI*0.55;
    for(let i=0;i<24;i++){const t=i/24,a=angle-trail*t;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,a-0.06,a+0.06);ctx.closePath();ctx.fillStyle=accent;ctx.globalAlpha=(1-t)*0.15;ctx.fill();}
    ctx.globalAlpha=1;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(angle)*r,cy+Math.sin(angle)*r);
    ctx.strokeStyle=accent;ctx.lineWidth=1.5;ctx.globalAlpha=0.9;ctx.stroke();ctx.globalAlpha=1;
    ctx.beginPath();ctx.arc(cx,cy,2,0,Math.PI*2);ctx.fillStyle=accent;ctx.fill();
    blips.forEach(b=>{
      const da=((angle-b.a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);
      b.alpha=da<0.25?Math.min(0.9,b.alpha+0.2):Math.max(0,b.alpha-0.007);
      if(b.alpha>0){ctx.beginPath();ctx.arc(b.x,b.y,2.5,0,Math.PI*2);ctx.fillStyle=accent;ctx.globalAlpha=b.alpha;ctx.fill();ctx.globalAlpha=1;}
    });
    ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle=border;ctx.lineWidth=1;ctx.globalAlpha=0.4;ctx.stroke();ctx.globalAlpha=1;
    angle=(angle+0.025)%(Math.PI*2);
    raf=requestAnimationFrame(draw);
  }
  draw();
  return ()=>cancelAnimationFrame(raf);
}

/* ===================== SIDEBAR ===================== */
function renderSidebar() {
  const list = document.getElementById('sidebar-list');
  list.innerHTML = '';
  events.forEach(ev => {
    const el = document.createElement('a');
    el.className = 'sev dim';
    el.id = 'sev-' + ev.id;
    el.href = ev.links[0].url;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
    el.title = ev.links[0].label;
    el.innerHTML =
      `<span class="sev-flag">${ev.flag}</span>` +
      `<span class="sev-name">${ev.name}</span>` +
      `<span class="sev-yr">${ev.year}</span>`;
    list.appendChild(el);
  });
}

function updateSidebar(finalIds) {
  let activeCount = 0;
  events.forEach(ev => {
    const el = document.getElementById('sev-' + ev.id);
    if (!el) return;
    let cls = 'sev';
    if (finalIds) {
      cls += finalIds.includes(ev.id) ? ' featured' : ' dim';
      if (finalIds.includes(ev.id)) activeCount++;
    } else if (!state.truthType) {
      cls += ' passive'; activeCount = events.length;
    } else {
      const typeMatch = ev.types.includes(state.truthType);
      const scoreMatch = ev.min <= state.score + 4;
      if (typeMatch && scoreMatch) { cls += ' featured'; activeCount++; }
      else if (typeMatch || scoreMatch) cls += ' active';
      else cls += ' dim';
    }
    el.className = cls;
  });
  const countEl = document.getElementById('sidebar-count');
  if (finalIds) countEl.textContent = '4 valda';
  else if (!state.truthType) countEl.textContent = '15 fall';
  else countEl.textContent = `${activeCount} matchas`;
}

/* ===================== MATRIX ===================== */
function renderMatrix() {
  const grid = document.getElementById('matrix-grid');
  grid.innerHTML = '';

  // Corner cell
  grid.appendChild(document.createElement('div'));

  // Column headers
  TYPE_SHORT.forEach((label, col) => {
    const th = document.createElement('div');
    th.className = 'mx-col-hd';
    th.id = `mx-col-${col}`;
    th.textContent = label;
    grid.appendChild(th);
  });

  // Rows: level header + 5 cells
  for (let row = 0; row < 5; row++) {
    const rh = document.createElement('div');
    rh.className = 'mx-row-hd';
    rh.id = `mx-row-${row}`;
    rh.textContent = LEVEL_SHORT[row];
    grid.appendChild(rh);

    for (let col = 0; col < 5; col++) {
      const typeName = TYPE_ORDER[col];
      const cell = document.createElement('div');
      cell.className = 'mx-cell';
      cell.id = `mx-${row}-${col}`;

      events.forEach(ev => {
        if (ev.types.includes(typeName) && scoreToRow(ev.min) === row) {
          const dot = document.createElement('div');
          dot.className = 'mx-dot passive';
          dot.dataset.evId = ev.id;
          dot.title = ev.name;
          cell.appendChild(dot);
        }
      });

      grid.appendChild(cell);
    }
  }
}

function updateMatrix(finalIds) {
  const typeCol = state.truthType ? TYPE_ORDER.indexOf(state.truthType) : -1;
  const scoreRow = scoreToCurrentRow(state.score);

  // Update column headers
  TYPE_SHORT.forEach((_, col) => {
    const el = document.getElementById(`mx-col-${col}`);
    if (el) el.classList.toggle('col-active', col === typeCol && !finalIds);
  });

  // Update row headers
  for (let row = 0; row < 5; row++) {
    const el = document.getElementById(`mx-row-${row}`);
    if (el) el.classList.toggle('row-active', row === scoreRow && state.truthType && !finalIds);
  }

  // Update cells
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const cell = document.getElementById(`mx-${row}-${col}`);
      if (!cell) continue;
      cell.classList.remove('cell-focus','cell-col','cell-row');
      if (!finalIds && state.truthType) {
        if (row === scoreRow && col === typeCol) cell.classList.add('cell-focus');
        else if (col === typeCol) cell.classList.add('cell-col');
        else if (row === scoreRow) cell.classList.add('cell-row');
      }
    }
  }

  // Update dots
  document.querySelectorAll('.mx-dot').forEach(dot => {
    const evId = dot.dataset.evId;
    const cell = dot.closest('.mx-cell');
    const [, rStr, cStr] = cell.id.split('-');
    const row = parseInt(rStr), col = parseInt(cStr);
    dot.className = 'mx-dot';

    if (finalIds) {
      dot.className += finalIds.includes(evId) ? ' featured' : ' dim';
    } else if (!state.truthType) {
      dot.className += ' passive';
    } else {
      const typeMatch = col === typeCol;
      const scoreMatch = row <= scoreRow;
      if (typeMatch && scoreMatch) dot.className += ' featured';
      else if (typeMatch) dot.className += ' type-match';
      else if (scoreMatch) dot.className += ' score-match';
      else dot.className += ' dim';
    }
  });
}

function updatePanels(finalIds) {
  updateSidebar(finalIds);
  updateMatrix(finalIds);
}

/* ===================== SCREENS ===================== */
function showScreen(id) {
  document.querySelectorAll('.qs-screen').forEach(s=>{s.classList.remove('active');s.style.display='none';});
  const el=document.getElementById(id);
  el.style.display='flex'; el.offsetHeight; el.classList.add('active');
}

/* ===================== SCORE RECALC ===================== */
function recalcState() {
  state.truthType=null; state.score=0;
  questions.forEach((q,qi)=>{
    if(state.answers[qi]===undefined) return;
    const opt=q.options[state.answers[qi]];
    if(q.scoring==='type') state.truthType=opt.value;
    else state.score+=opt.points;
  });
}

/* ===================== QUESTIONS ===================== */
function renderQ() {
  const q=questions[state.q];
  document.getElementById('progress-fill').style.width=(state.q/questions.length*100)+'%';
  document.getElementById('q-counter').textContent=`Fråga ${state.q+1} av ${questions.length}`;
  document.getElementById('q-text').textContent=q.text;
  const sub=document.getElementById('q-subtitle');
  sub.textContent=q.subtitle||''; sub.style.display=q.subtitle?'block':'none';
  const existing=state.answers[state.q];
  const list=document.getElementById('q-options');
  list.innerHTML='';
  q.options.forEach((opt,i)=>{
    const btn=document.createElement('button');
    btn.className='option-btn'+(existing===i?' selected':'');
    if(opt.emoji){const sp=document.createElement('span');sp.className='opt-emoji';sp.setAttribute('aria-hidden','true');sp.textContent=opt.emoji;btn.appendChild(sp);}
    const txt=document.createElement('span');txt.textContent=opt.text;btn.appendChild(txt);
    btn.addEventListener('click',()=>pickOption(i));
    list.appendChild(btn);
  });
  document.getElementById('btn-back').disabled=state.q===0;
  document.getElementById('btn-fwd').disabled=existing===undefined;
}

function pickOption(idx) {
  if(advanceTimer){clearTimeout(advanceTimer);advanceTimer=null;}
  state.answers[state.q]=idx;
  recalcState();
  document.querySelectorAll('.option-btn').forEach((b,i)=>b.classList.toggle('selected',i===idx));
  document.getElementById('btn-fwd').disabled=false;
  updatePanels();
  advanceTimer=setTimeout(()=>{advanceTimer=null;advance();},370);
}

function advance(){state.q++;if(state.q>=questions.length)showResult();else renderQ();}

function goBack(){
  if(advanceTimer){clearTimeout(advanceTimer);advanceTimer=null;}
  if(state.q>0){state.q--;recalcState();updatePanels();renderQ();}
}
function goForward(){
  if(advanceTimer){clearTimeout(advanceTimer);advanceTimer=null;}
  if(state.answers[state.q]!==undefined) advance();
}

/* ===================== RESULT ===================== */
function getDiag(s){return diagnoses.find(d=>s>=d.range[0]&&s<=d.range[1])||diagnoses[diagnoses.length-1];}

function getTopEvents(tt,score){
  let pool=events.filter(e=>e.types.includes(tt)&&e.min<=score+3);
  if(pool.length<3) events.forEach(e=>{if(!pool.includes(e)&&e.min<=score+4)pool.push(e);});
  pool.sort((a,b)=>(a.types.includes(tt)?0:1)-(b.types.includes(tt)?0:1));
  return pool.slice(0,4);
}

function saveResult(diag,tt){
  try{
    const ex=JSON.parse(localStorage.getItem('uapquiz_results')||'[]');
    ex.push({diagnosis:diag.label,truthType:tt,score:state.score,timestamp:new Date().toISOString()});
    localStorage.setItem('uapquiz_results',JSON.stringify(ex));
    return true;
  }catch(e){return false;}
}

function showResult(){
  const diag=getDiag(state.score);
  const tt=typeLabels[state.truthType]||{label:'Okänd',emoji:'❓'};
  const topEvs=getTopEvents(state.truthType,state.score);
  const finalIds=topEvs.map(e=>e.id);
  document.getElementById('r-diag').textContent=diag.icon+' '+diag.label;
  document.getElementById('r-type').textContent=tt.emoji+' '+tt.label;
  document.getElementById('r-score-lbl').textContent=`Poäng: ${state.score} / 13`;
  document.getElementById('r-desc').textContent=diag.desc;
  document.getElementById('saved-note').hidden=!saveResult(diag,state.truthType);
  updatePanels(finalIds);
  showScreen('s-result');
  setTimeout(()=>{document.getElementById('r-score-fill').style.width=(state.score/13*100)+'%';},80);
  const grid=document.getElementById('r-events');
  grid.innerHTML='';
  topEvs.forEach(ev=>{
    const readMore=`<a class="ev-link ev-readmore" href="/testversion/quiz/${ev.id}">📖 Läs mer om fallet</a>`;
    const linksHTML=readMore+ev.links.map(l=>`<a class="ev-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join('');
    const card=document.createElement('div');
    card.className='event-card';
    card.innerHTML=`<div class="ev-meta"><span class="ev-flag">${ev.flag}</span><span class="ev-yr">${ev.country} · ${ev.year}</span></div>`+
      `<div class="ev-name">${ev.name}</div><div class="ev-desc">${ev.desc}</div>`+
      `<div class="ev-why">${ev.why}</div><div class="ev-links">${linksHTML}</div>`;
    grid.appendChild(card);
  });
}

/* ===================== INIT ===================== */
function init(){
  document.querySelectorAll('.qs-screen').forEach(s=>{s.style.display='none';s.classList.remove('active');});
  const intro=document.getElementById('s-intro');
  intro.style.display='flex'; intro.classList.add('active');

  renderSidebar();
  renderMatrix();
  updatePanels();
  stopRadarFn=startRadar();

  document.getElementById('data-toggle-btn').addEventListener('click',()=>{
    const d=document.getElementById('data-details'), open=!d.hidden;
    d.hidden=open; document.getElementById('data-toggle-btn').textContent=open?'Visa mer ▾':'Dölj ▴';
  }, { signal: controller.signal });

  document.getElementById('btn-start').addEventListener('click',()=>{
    if(stopRadarFn){stopRadarFn();stopRadarFn=null;}
    state={q:0,truthType:null,score:0,answers:[]};
    showScreen('s-question'); renderQ(); updatePanels();
  }, { signal: controller.signal });

  document.getElementById('btn-back').addEventListener('click',goBack, { signal: controller.signal });
  document.getElementById('btn-fwd').addEventListener('click',goForward, { signal: controller.signal });

  document.getElementById('btn-restart').addEventListener('click',()=>{
    if(advanceTimer){clearTimeout(advanceTimer);advanceTimer=null;}
    state={q:0,truthType:null,score:0,answers:[]};
    showScreen('s-intro'); stopRadarFn=startRadar(); updatePanels();
  }, { signal: controller.signal });
}

init();
return () => {
  controller.abort();
  if (advanceTimer) clearTimeout(advanceTimer);
  if (stopRadarFn) stopRadarFn();
};
}
