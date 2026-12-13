/* Shared by the book (index.html) and the atlas (atlas.html). */
const $=s=>document.querySelector(s);
const W='https://en.wikipedia.org';
const KEY='rabbit-hole-atlas.v1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const wurl=t=>W+'/wiki/'+encodeURIComponent(t.replace(/ /g,'_'));
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

const CURATED=`Voynich manuscript|Codex Seraphinianus|Antikythera mechanism|Phaistos Disc|Rongorongo|Linear A|Library of Ashurbanipal|Dancing plague of 1518|Tanganyika laughter epidemic|Emu War|Tarrare|Defenestrations of Prague|Pig War (1859)|Year Without a Summer|Tunguska event|Carrington Event|Wow! signal|Bloop|Mpemba effect|Fermi paradox|Boltzmann brain|Banach–Tarski paradox|Ship of Theseus|Zeno's paradoxes|Gödel's incompleteness theorems|Penrose tiling|Mandelbrot set|Conway's Game of Life|Langton's ant|Tardigrade|Turritopsis dohrnii|Physarum polycephalum|Mycorrhizal network|Ophiocordyceps unilateralis|Toxoplasma gondii|Axolotl|Mantis shrimp|Cuttlefish|Superb lyrebird|Bowerbird|Pistol shrimp|Bdelloidea|Siphonophorae|Vampire squid|Hagfish|Naked mole-rat|Greenland shark|Coelacanth|Lazarus taxon|Ginkgo biloba|Welwitschia|Pando (tree)|Rafflesia arnoldii|Lichen|Bioluminescence|Ant mill|Waggle dance|Dunbar's number|Frequency illusion|Nocebo|Phantom limb|Synesthesia|Blindsight|Capgras delusion|Hypnagogia|Earworm|Stendhal syndrome|Paris syndrome|Jerusalem syndrome|Kuleshov effect|Uncanny valley|Wabi-sabi|Kintsugi|Saudade|Memento mori|Vanitas|Cabinet of curiosities|Mechanical Turk|Digesting Duck|Prague astronomical clock|Marine chronometer|Voyager Golden Record|Arecibo message|Pioneer plaque|Clock of the Long Now|Svalbard Global Seed Vault|Long-term nuclear waste warning messages|Göbekli Tepe|Çatalhöyük|Derinkuyu underground city|Nazca Lines|Moai|Great Zimbabwe|Timbuktu manuscripts|Mansa Musa|Incense Route|Tulip mania|Emperor Norton|Piltdown Man|Cottingley Fairies|Cardiff Giant|Fiji mermaid|Mary Toft|Island gigantism|Homo floresiensis|Denisovan|Ötzi|Bog body|Terracotta Army|Sutton Hoo|Book of Kells|Illuminated manuscript|Marginalia|Drollery|Bestiary|Ultramarine|Tyrian purple|Mummy brown|Scheele's green|Cochineal|Iron gall ink|Palimpsest|Archimedes Palimpsest|Nebra sky disc|Damascus steel|Greek fire|Roman concrete|Prince Rupert's drop|Lycurgus Cup|Theriac|Mithridatism|Philosopher's stone|Paracelsus|John Dee|Athanasius Kircher|Method of loci|Ramon Llull|The Library of Babel|Oulipo|Lipogram|Exquisite corpse|Throat singing|Theremin|Glass harmonica|Aeolian harp|Singing sand|The Hum|Ball lightning|St. Elmo's fire|Fata Morgana (mirage)|Brocken spectre|Green flash|Noctilucent cloud|Morning Glory cloud|Upper-atmospheric lightning|Sargasso Sea|Point Nemo|Lake Natron|Lake Nyos disaster|Danakil Depression|Darvaza gas crater|Centralia, Pennsylvania|Kowloon Walled City|Hashima Island|Zone Rouge|Null Island|Bir Tawil|Principality of Sealand|Baarle-Hertog|Trap street|Phantom island|Hy-Brasil|Terra Australis|Hereford Mappa Mundi|Here be dragons|Dymaxion map|Numbers station|UVB-76|Toki Pona|Whistled language|Silbo Gomero|Pirahã language|Linguistic relativity|Proto-Indo-European language|Cuneiform|Quipu|Tally stick|Tide-predicting machine|Difference engine|Jacquard machine|Enigma machine|Zimmermann Telegram|Rosetta Stone|Codex Gigas|Astrolabe|Water clock|Maxwell's demon|Laplace's demon|Sonoluminescence|Bose–Einstein condensate|Rogue wave|Seiche|Tidal bore|Moskstraumen|Fairy circle|Mima mounds|Sailing stones|Desert varnish|Fulgurite|Pallasite|Libyan desert glass|Trinitite|Natural nuclear fission reactor|Snowball Earth|Great Oxidation Event|Cambrian explosion|Ediacaran biota|Burgess Shale|Hallucigenia|Opabinia|Anomalocaris|Meganeura|Dodo|Passenger pigeon|Thylacine|Steller's sea cow|Haast's eagle|Elephant bird|Glyptodon|Megatherium|Antipodes Islands|Tristan da Cunha|Pitcairn Islands|Bouvet Island|Kerguelen Islands|Uffizi|Hanging Gardens of Babylon|Lighthouse of Alexandria|Qanat|Stepwell|Windcatcher|Yakhchāl|Hōryū-ji|Ise Grand Shrine|Sky burial|Famadihana|Momijigari|Sokushinbutsu|Ars moriendi|Danse Macabre|Hungry ghost|Kitsune|Tanuki|Golem|Homunculus|Basilisk|Barnacle goose myth|Vegetable Lamb of Tartary|Prester John|Gog and Magog|Mount Meru|Axis mundi|Yggdrasil|World Turtle|Antikythera wreck|Uluburun shipwreck|Vasa (ship)|Mary Celeste|Franklin's lost expedition|Dyatlov Pass incident|Lost Colony|Kaspar Hauser|Green children of Woolpit|Sator Square|Magic square|Kryptos|Beale ciphers|Zodiac Killer|Shugborough inscription|Copper Scroll|Dead Sea Scrolls|Nag Hammadi library|Cairo Geniza|Oxyrhynchus Papyri|Herculaneum papyri|Vindolanda tablets|Lewis chessmen|Bayeux Tapestry|Unicorn Tapestries|Garden of Earthly Delights|Tacuinum Sanitatis|Très Riches Heures du Duc de Berry|Hortus conclusus|Physic garden|Wardian case|Victorian fern craze|Language of flowers|Herbarium|Wollemia|Corpse flower|Sea of Galilee Boat|Chess automaton|Ondes Martenot|Player piano|Musical saw|Gamelan|Carillon|Bell-ringing|Campanology|Change ringing|Cymatics|Chladni figure|Golden ratio|Fibonacci number|Phyllotaxis|Voronoi diagram|Turing pattern|Belousov–Zhabotinsky reaction|Murmuration|Slime mold|Leafcutter ant|Army ant|Termite mound|Honeyguide|Cleaner fish|Cordyceps|Lucid dream|Déjà vu|Kowloon Walled City`.split('|');

/* ---------- saved state ---------- */
let S;
function loadS(){
  let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  S=Object.assign({nodes:[],cur:null,list:[],src:'mixed'},s&&Array.isArray(s.nodes)?s:{});
  S.view??='subject';S.off??={};S.fold??={};S.order??='az';S.list??=[];
}
loadS();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const byId=id=>S.nodes.find(n=>n.id===id);
const lineage=n=>{const a=[];while(n){a.unshift(n);n=byId(n.p)}return a};
const FROM={curated:'Drawn from the curated curiosities',wild:'Drawn at random from all of Wikipedia',mine:'Drawn from your own list',search:'Found by your own search',thread:'Followed from a link in the text',kindred:'Found among kindred pages',leap:'Taken as a wild leap'};

/* ---------- Wikipedia ---------- */
async function api(params){
  const u=new URL(W+'/w/api.php');
  for(const [k,v] of Object.entries({format:'json',formatversion:2,origin:'*',...params}))u.searchParams.set(k,v);
  const r=await fetch(u);if(!r.ok)throw new Error('Wikipedia said '+r.status);return r.json();
}
async function summary(t){
  const r=await fetch(W+'/api/rest_v1/page/summary/'+encodeURIComponent(t.replace(/ /g,'_')));
  if(!r.ok)throw new Error('missing');return r.json();
}
async function resolve(q){
  try{const s=await summary(q);if(s.type!=='disambiguation')return s}catch(e){}
  const r=await api({action:'query',list:'search',srsearch:q,srlimit:1,srnamespace:0});
  const hit=r.query?.search?.[0];if(!hit)throw new Error('Nothing found for '+q);
  return summary(hit.title);
}
async function suggest(q){
  const r=await api({action:'query',generator:'prefixsearch',gpssearch:q,gpslimit:8,gpsnamespace:0,prop:'description|pageprops',ppprop:'disambiguation',redirects:1});
  let ps=(r.query?.pages||[]).sort((a,b)=>a.index-b.index);
  if(ps.length<3){
    const s=await api({action:'query',generator:'search',gsrsearch:q,gsrlimit:8,gsrnamespace:0,prop:'description'});
    const seen=new Set(ps.map(p=>p.title));
    ps=ps.concat((s.query?.pages||[]).sort((a,b)=>a.index-b.index).filter(p=>!seen.has(p.title)));
  }
  return ps.slice(0,8).map(p=>({t:p.title,d:p.pageprops?'Several meanings':(p.description||'')}));
}
async function wild(){
  const r=await api({action:'query',generator:'random',grnnamespace:0,grnlimit:20,prop:'info|pageprops',ppprop:'disambiguation'});
  const ps=(r.query?.pages||[]).filter(p=>!p.pageprops&&!/^List of|\b(season|election|championship|cup|squad)\b|^\d{4} /i.test(p.title)).sort((a,b)=>b.length-a.length);
  if(!ps.length)throw new Error('empty');
  return ps[0].title;
}
async function pick(){
  let src=S.src;
  if(src==='mine'&&!S.list.length)src='mixed';
  if(src==='mixed')src=Math.random()<.6?'curated':'wild';
  if(src==='wild')return{q:await wild(),from:'wild'};
  const pool=src==='mine'?S.list:CURATED;
  const seen=new Set(S.nodes.filter(n=>!n.p).map(n=>(n.q||n.t).toLowerCase()));
  const fresh=pool.filter(t=>!seen.has(t.toLowerCase()));
  return{q:rnd(fresh.length?fresh:pool),from:src};
}

/* ---------- sorting into subjects ---------- */
const LW='https://api.wikimedia.org/service/lw/inference/v1/models/outlink-topic-model:predict';
const SUBJ={'Culture':'Arts and culture','STEM':'Science and nature','History and Society':'History and society','Geography':'Places'};
const FIELD={'Biography':'People','STEM':'General science','Geographical':'Landscapes'};
const UNSORTED={s:'Not yet sorted',f:'Waiting to be filed'};
function catFrom(topic){
  const p=topic.replace(/\*/g,'').replace(/_/g,' ').split('.');
  let f=p[0]==='Geography'?(p[1]==='Regions'?(p[2]||'Regions'):p[1]):p[p.length-1];
  f=FIELD[f]||f;if(f===p[0])f='General';
  return{s:SUBJ[p[0]]||p[0],f};
}
async function classify(t){
  try{
    const r=await fetch(LW,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page_title:t,lang:'en',threshold:.1})});
    if(!r.ok)return null;
    const res=((await r.json()).prediction?.results||[]).sort((a,b)=>b.score-a.score);
    if(!res.length)return null;
    return catFrom((res.find(x=>!x.topic.endsWith('*')&&x.score>=.2)||res[0]).topic);
  }catch(e){return null}
}
const sameT=t=>S.nodes.filter(n=>n.k==='topic'&&n.t.toLowerCase()===t.toLowerCase());
const catOf=n=>n.cat||sameT(n.t).find(x=>x.cat)?.cat||UNSORTED;
function setCat(t,c,man){for(const n of sameT(t)){n.cat={s:c.s,f:c.f};if(man)n.man=true;else delete n.man}}
function unfold(c){delete S.fold['s:'+c.s];delete S.fold['f:'+c.s+'/'+c.f]}
let onCat=()=>{};
const pending=new Set();
async function ensureCat(n){
  if(n.cat||pending.has(n.t))return;
  const have=sameT(n.t).find(x=>x.cat);if(have){n.cat={...have.cat};save();return}
  pending.add(n.t);
  const c=await classify(n.t);pending.delete(n.t);
  if(!c||sameT(n.t).some(x=>x.cat))return;
  setCat(n.t,c);
  if(byId(S.cur)?.t===n.t)unfold(c);
  save();onCat(n);
}
async function sweep(){for(const n of S.nodes.filter(x=>x.k==='topic'&&!x.cat))await ensureCat(n)}

/* ---------- gothic emblems ---------- */
const ICONS={
castle:'<path d="M5 28V13h3v2h2v-2h3V7h2v2h2V7h2v6h3v2h2v-2h3v15z" fill="var(--gold)"/><path d="M13.5 28v-4a2.5 2.5 0 0 1 5 0v4z" fill="#1a140e"/><path d="M16 9V2"/><path d="M16 2.5l5 1.8-5 1.8z" fill="var(--verm)"/><path d="M8.5 18v3M23.5 18v3"/>',
sword:'<path d="M16 2.5l2 3v13h-4v-13z" fill="var(--pg)"/><path d="M16 6v11" stroke-width="1"/><rect x="8.5" y="18.5" width="15" height="3" rx="1.5" fill="var(--gold)"/><path d="M16 21.5v5" stroke-width="2.6"/><circle cx="16" cy="28" r="2" fill="var(--verm)"/>',
crown:'<path d="M5 24L7 11l5 6 4-9 4 9 5-6 2 13z" fill="var(--gold)"/><rect x="5" y="24" width="22" height="4" rx="1" fill="var(--gold)"/><circle cx="7" cy="10" r="1.6" fill="var(--verm)"/><circle cx="16" cy="7" r="1.8" fill="var(--verm)"/><circle cx="25" cy="10" r="1.6" fill="var(--verm)"/><g fill="var(--tile)" stroke="none"><circle cx="16" cy="26" r="1.2"/><circle cx="10.5" cy="26" r="1"/><circle cx="21.5" cy="26" r="1"/></g>',
coins:'<path d="M3 17v9a7 2.6 0 0 0 14 0v-9" fill="var(--gold)"/><path d="M3 20a7 2.6 0 0 0 14 0M3 23a7 2.6 0 0 0 14 0" stroke-width="1"/><ellipse cx="10" cy="17" rx="7" ry="2.6" fill="var(--gold)"/><circle cx="23" cy="13" r="6" fill="var(--gold)"/><circle cx="23" cy="13" r="3.6"/><path d="M23 11v4M21 13h4" stroke-width="1"/>',
ship:'<path d="M16 21V4"/><path d="M16 5c6 2 7.5 9 0 14z" fill="var(--pg)"/><path d="M16 7c-5 2-6 8 0 11z" fill="var(--pg)"/><path d="M16 4l4.5 1.4L16 7" fill="var(--verm)"/><path d="M4 20h24l-4 6.5H8z" fill="var(--verm)"/><path d="M3 29.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0 4 1.5 6 0" stroke="var(--tile)"/>',
scroll:'<rect x="8" y="6" width="16" height="20" fill="var(--pg)"/><path d="M6.5 6a2 2 0 0 1 2-2h16a2 2 0 0 1 0 4h-16a2 2 0 0 1-2-2zM6.5 26a2 2 0 0 1 2-2h16a2 2 0 0 1 0 4h-16a2 2 0 0 1-2-2z" fill="var(--gold)"/><path d="M11 12h10M11 15.5h10M11 19h7" stroke-width="1.1"/>',
book:'<path d="M2.5 9v17c5-1 10 0 13.5 2 3.5-2 8.5-3 13.5-2V9" fill="var(--gold)"/><path d="M16 8c-3-2-7-3-11.5-2v17c4.5-1 8.5 0 11.5 2zM16 8c3-2 7-3 11.5-2v17c-4.5-1-8.5 0-11.5 2z" fill="var(--pg)"/><path d="M7.5 11c2-.3 4.5 0 6 .8M7.5 15c2-.3 4.5 0 6 .8M18.5 11.8c1.5-.8 4-1.1 6-.8M18.5 15.8c1.5-.8 4-1.1 6-.8" stroke-width="1"/><path d="M21 6.5v9l1.5-1.6 1.5 1.6V6.2" fill="var(--verm)" stroke-width="1"/>',
owl:'<path d="M8.5 14L7.5 4.5l5 4h7l5-4-1 9.5c2 3 2 7 0 10-2 4-5.5 5-7.5 5s-5.5-1-7.5-5c-2-3-2-7 0-10z" fill="var(--gold)"/><circle cx="12.5" cy="13" r="3.2" fill="var(--pg)"/><circle cx="19.5" cy="13" r="3.2" fill="var(--pg)"/><circle cx="12.5" cy="13" r="1.3" fill="#1a140e"/><circle cx="19.5" cy="13" r="1.3" fill="#1a140e"/><path d="M16 15.5l-1.4 2h2.8z" fill="var(--verm)"/><path d="M11.5 21c1 2 2.5 3 4.5 3.5M20.5 21c-1 2-2.5 3-4.5 3.5" stroke-width="1.1"/><path d="M5 30h22" stroke="var(--c4)"/>',
candle:'<path d="M16 3.5c3 3 3.2 6 0 7.5-3.2-1.5-3-4.5 0-7.5z" fill="var(--verm)"/><path d="M16 6.5c1.3 1.5 1.3 3 0 3.8-1.3-.8-1.3-2.3 0-3.8z" fill="var(--gold)" stroke="none"/><path d="M16 11v1.5"/><path d="M12 12.5h8v13.5h-8z" fill="var(--pg)"/><path d="M12 15c1 0 1 3 2 3s1-3 2-3" stroke-width="1"/><path d="M7.5 26h17l-2.5 4h-12z" fill="var(--gold)"/><path d="M7 7l1.5 1.5M25 7l-1.5 1.5M5.5 13h2M24.5 13h2" stroke="var(--gold2)"/>',
lute:'<path d="M19 15.5l8-9" stroke-width="3"/><path d="M5.5 23c0-6 4.5-10 10-10 4 0 6.5 3 6 7-.6 5-5 9.5-10 9.5-3.5 0-6-2.5-6-6.5z" fill="var(--gold)"/><circle cx="13" cy="21.5" r="2.6" fill="#1a140e"/><path d="M25.5 4.5l3.5 3-2 2-3.5-3z" fill="var(--verm)"/><path d="M10 26.5l17-19.5M8.5 25.5l17-19.5" stroke-width=".6"/>',
arch:'<path d="M7.5 29V15c0-6 4-10.5 8.5-12.5 4.5 2 8.5 6.5 8.5 12.5v14z" fill="var(--tile)"/><path d="M10.5 28V17c0-3 2-5.5 4.5-6.5V28zM21.5 28V17c0-3-2-5.5-4.5-6.5V28z" fill="var(--gold)"/><circle cx="16" cy="8" r="2" fill="var(--pg)"/><path d="M5.5 29h21" stroke-width="2"/>',
mask:'<path d="M6.5 6c6.3-2.2 12.7-2.2 19 0 1 9.5-1.5 18.5-9.5 21.5C8 24.5 5.5 15.5 6.5 6z" fill="var(--pg)"/><path d="M9.5 12.5q2.75-2.4 5.5 0q-2.75 2.4-5.5 0zM17 12.5q2.75-2.4 5.5 0q-2.75 2.4-5.5 0z" fill="#1a140e"/><path d="M11 18.5q5 5.5 10 0q-5 2-10 0z" fill="var(--verm)"/><path d="M6.5 8L2.5 6M25.5 8l4-2" stroke="var(--verm)"/><path d="M9.5 10q2.75-2 5.5 0M17 10q2.75-2 5.5 0" stroke-width="1"/>',
goblet:'<path d="M8 4.5h16c0 7-3 11.5-8 11.5S8 11.5 8 4.5z" fill="var(--gold)"/><path d="M8.6 8h14.8" stroke="var(--verm)" stroke-width="1.2"/><path d="M16 16v8"/><circle cx="16" cy="20" r="1.7" fill="var(--verm)"/><path d="M10 28.5c1-3 4-4.5 6-4.5s5 1.5 6 4.5z" fill="var(--gold)"/>',
laurel:'<path d="M11 27C5.5 22 5 12 10.5 5.5M21 27c5.5-5 6-15 .5-21.5" stroke="var(--c2)" stroke-width="1.6"/><g fill="var(--c2)" stroke="none"><ellipse cx="8.3" cy="23" rx="1.6" ry="3.4" transform="rotate(-40 8.3 23)"/><ellipse cx="6.6" cy="18" rx="1.6" ry="3.4" transform="rotate(-15 6.6 18)"/><ellipse cx="6.8" cy="13" rx="1.6" ry="3.4" transform="rotate(15 6.8 13)"/><ellipse cx="8.4" cy="8.5" rx="1.6" ry="3.4" transform="rotate(35 8.4 8.5)"/><ellipse cx="23.7" cy="23" rx="1.6" ry="3.4" transform="rotate(40 23.7 23)"/><ellipse cx="25.4" cy="18" rx="1.6" ry="3.4" transform="rotate(15 25.4 18)"/><ellipse cx="25.2" cy="13" rx="1.6" ry="3.4" transform="rotate(-15 25.2 13)"/><ellipse cx="23.6" cy="8.5" rx="1.6" ry="3.4" transform="rotate(-35 23.6 8.5)"/></g><path d="M11 27l5 2.5 5-2.5" stroke="var(--verm)" stroke-width="1.6"/><circle cx="16" cy="16" r="3" fill="var(--gold)"/>',
mushroom:'<path d="M11.5 17c0 4-1 8-2 11h13c-1-3-2-7-2-11z" fill="var(--pg)"/><path d="M3.5 17.5c0-7.5 5.5-13 12.5-13s12.5 5.5 12.5 13z" fill="var(--verm)"/><g fill="var(--pg)" stroke="none"><circle cx="10" cy="12" r="1.7"/><circle cx="16.5" cy="8.6" r="2"/><circle cx="22.5" cy="12.8" r="1.6"/><circle cx="13" cy="15.2" r="1.1"/><circle cx="19.5" cy="15.3" r="1.2"/></g><path d="M4 29.5c1.5-.5 2.5-2.5 2.5-5M28 29.5c-1.5-.5-2.5-2.5-2.5-5M4 29.5h24" stroke="var(--c2)"/>',
mountain:'<circle cx="24.5" cy="7.5" r="3.2" fill="var(--gold)"/><path d="M2 28.5L12 9l4.5 6.5 3.5-4.5 10 17.5z" fill="var(--tile)"/><path d="M12 9l-3.3 6.4 2-1 1.6 1.6 1.7-1.2 2.5.7z" fill="var(--pg)"/><path d="M6.5 28.5v-3"/><path d="M6.5 25.5l-2.5.2 2.5-6 2.5 6z" fill="var(--c2)"/>',
sunmoon:'<path d="M13 3v3M13 22v3M2 14h3M21 14h3M5.2 6.2l2.1 2.1M18.7 19.7l2.1 2.1M5.2 21.8l2.1-2.1M18.7 8.3l2.1-2.1" stroke="var(--gold2)" stroke-width="1.8"/><circle cx="13" cy="14" r="6.5" fill="var(--gold)"/><path d="M10.6 12.6h.1M15.3 12.6h.1" stroke-width="2"/><path d="M10.4 16.2q2.6 2.2 5.2 0" stroke-width="1.1"/><path d="M25.5 18.5a5 5 0 1 0 3.5 8.5 4 4 0 1 1-3.5-8.5z" fill="var(--pg)"/><path d="M26 3.5l.8 1.8 1.9.2-1.4 1.3.4 1.9-1.7-.9-1.7.9.4-1.9-1.4-1.3 1.9-.2z" fill="var(--gold)" stroke-width=".8"/>',
alembic:'<path d="M12 9V5c0-1.2.8-2 2-2h4l9 9" stroke-width="1.6"/><path d="M27 12v2.5" stroke="var(--tile)"/><path d="M10 8.5h4v6.2a7 7 0 1 1-4 0z" fill="var(--pg)"/><path d="M5.4 22.5a6.8 6.8 0 0 0 13.2 0z" fill="var(--c2)"/><g fill="var(--c2)" stroke="none"><circle cx="11" cy="20" r="1"/><circle cx="13.5" cy="18" r=".8"/></g>',
divider:'<path d="M6 27q10-6 20 0" stroke="var(--tile)" stroke-dasharray="1.5 2.5"/><path d="M16 6.5L9 28M16 6.5L23 28" stroke-width="2.2"/><path d="M11.5 20.5q4.5 2 9 0" stroke-width="1.2"/><circle cx="16" cy="5" r="2.6" fill="var(--gold)"/>',
astrolabe:'<circle cx="16" cy="4" r="2"/><circle cx="16" cy="18" r="11.5" fill="var(--gold)"/><circle cx="16" cy="18" r="8.5" fill="var(--tile)"/><path d="M16 10v16M8 18h16" stroke="var(--pg)" stroke-width=".8"/><circle cx="16" cy="18" r="4.5" stroke="var(--pg)" stroke-width=".8"/><path d="M9.5 23.5l13-11" stroke="var(--gold)" stroke-width="2"/><circle cx="16" cy="18" r="1.2" fill="var(--pg)"/>',
gear:'<circle cx="16" cy="16" r="11" stroke-width="4.2" stroke-dasharray="4.32 4.32"/><circle cx="16" cy="16" r="9" fill="var(--gold)"/><circle cx="16" cy="16" r="3.2" fill="var(--pg)"/><path d="M16 7v5.5M16 19.5V25M7 16h5.5M19.5 16H25" stroke-width="1.1"/>',
mortar:'<path d="M17 15L25.5 4" stroke-width="3.2"/><ellipse cx="10" cy="12.5" rx="1.6" ry="3.2" transform="rotate(-30 10 12.5)" fill="var(--c2)"/><path d="M5 16h22c0 7-5 11-11 11S5 23 5 16z" fill="var(--gold)"/><path d="M3.5 16h25" stroke-width="2"/><path d="M11 27h10v2.5H11z" fill="var(--gold)"/>',
monk:'<path d="M16 3c-5 0-8 4-8 9v4c-3 3-4 8-4 13h24c0-5-1-10-4-13v-4c0-5-3-9-8-9z" fill="var(--tile)"/><ellipse cx="16" cy="12.5" rx="4" ry="5" fill="#1a140e"/><g fill="var(--gold)" stroke="none"><circle cx="14.4" cy="12" r=".9"/><circle cx="17.6" cy="12" r=".9"/></g><path d="M10 22q6 2.5 12 0" stroke="var(--gold)" stroke-width="1.6"/><path d="M14 23.5l-1 4M18 23.5l1 4" stroke="var(--gold)" stroke-width="1.2"/>',
web:'<path d="M16 16L3 3M16 16V2M16 16L29 3M16 16h14M16 16l13 13M16 16v14M16 16L3 29M16 16H2M16 11l3.5 1.5L21 16l-1.5 3.5L16 21l-3.5-1.5L11 16l1.5-3.5zM16 6l7 3 3 7-3 7-7 3-7-3-3-7 3-7z" stroke-width=".9"/><path d="M19 20.5l3 1.5M19 24.5l3-1M26.5 20.5l-3 1.5M26.5 24.5l-3-1" stroke-width=".9"/><circle cx="22.8" cy="22.8" r="2.4" fill="var(--verm)"/><circle cx="22.8" cy="19.8" r="1.4" fill="var(--verm)"/>',
keys:'<g stroke="var(--gold2)" stroke-width="2.4"><path d="M9 25L23.5 10.5M23 25L8.5 10.5M9 25l2.5 2.5M11 23l2 2M23 25l-2.5 2.5M21 23l-2 2"/></g><circle cx="25.5" cy="8.5" r="3.4" fill="var(--gold)"/><circle cx="6.5" cy="8.5" r="3.4" fill="var(--gold)"/><circle cx="25.5" cy="8.5" r="1.2" fill="var(--pg)"/><circle cx="6.5" cy="8.5" r="1.2" fill="var(--pg)"/>',
orb:'<path d="M16 9V2M12.8 4.5h6.4" stroke-width="2.2"/><circle cx="16" cy="19.5" r="10" fill="var(--tile)"/><path d="M6 19.5h20M16 9.5v20" stroke="var(--gold)" stroke-width="2.4"/><circle cx="16" cy="19.5" r="10"/><circle cx="16" cy="19.5" r="1.6" fill="var(--verm)"/>',
hourglass:'<path d="M6.5 3.5h19M6.5 28.5h19" stroke-width="2.4" stroke="var(--gold2)"/><path d="M9 4.5c0 6 6 8 6 11.5S9 21.5 9 27.5h14c0-6-6-8-6-11.5s6-5.5 6-11.5z" fill="var(--pg)"/><path d="M11.2 27c1-3 3.8-4 4.8-4s3.8 1 4.8 4zM11.8 8.5h8.4c-.8 2-2.8 3.8-4.2 4.8-1.4-1-3.4-2.8-4.2-4.8z" fill="var(--gold)" stroke="none"/><path d="M16 15v7" stroke="var(--gold)" stroke-width=".8" stroke-dasharray="1 1.2"/>',
fleur:'<g fill="var(--gold)"><path d="M16 3c3 3 4 8 0 14-4-6-3-11 0-14z"/><path d="M15 18c-1.5-5-6-7.5-10-5.5 2.5.3 4 2.3 4 5s2.5 4 6 .5z"/><path d="M17 18c1.5-5 6-7.5 10-5.5-2.5.3-4 2.3-4 5s-2.5 4-6 .5z"/><path d="M16 21v5"/><path d="M12.5 29.5c1-2.5 2-3.5 3.5-3.5s2.5 1 3.5 3.5z"/></g><rect x="10" y="17" width="12" height="3.2" rx="1.2" fill="var(--verm)"/>',
rose:'<path d="M16 22v8" stroke="var(--c2)" stroke-width="1.8"/><ellipse cx="12" cy="26" rx="1.8" ry="3.4" transform="rotate(-55 12 26)" fill="var(--c2)"/><ellipse cx="20" cy="25" rx="1.8" ry="3.4" transform="rotate(55 20 25)" fill="var(--c2)"/><circle cx="16" cy="14" r="8" fill="var(--verm)"/><path d="M16 9.5c3 0 4.5 3 2.5 5s-5.5 1.5-5.5-1.5 2-4.5 5-4M9 12c2 4 5 6 10 5.5" stroke="var(--pg)" stroke-width="1.1"/>',
quill:'<path d="M27 3C17 5 10 12 7.5 23l2 1C14 14 20 8 27 3z" fill="var(--pg)"/><path d="M27 3c-4 6-9 11-17.5 21" stroke-width="1"/><path d="M7.5 23L5 29l4.5-5" fill="#1a140e"/><path d="M3 29.5h12" stroke="var(--tile)"/>'
};
const ICON_RULES=[[/not yet|waiting/,'hourglass'],[/arts and culture/,'lute'],[/milit|war|battle|weapon/,'sword'],[/internet/,'web'],[/hist|archaeo|ancient|mediev/,'castle'],[/polit|govern|law|royal|monarch/,'crown'],[/econ|business|money|trade|financ/,'coins'],[/transport|ship|sea|naval|navig/,'ship'],[/lingu|language|writing|script/,'scroll'],[/litera|book|librar|poet|story|myth|folk/,'book'],[/educat|philos|wisdom/,'owl'],[/relig|spirit|occult|magic|church|saint/,'candle'],[/music|sound|song/,'lute'],[/architect|visual|art|paint|sculpt/,'arch'],[/film|media|perform|theat|comic|anime|game|entertain/,'mask'],[/food|drink|cook|wine/,'goblet'],[/sport/,'laurel'],[/biol|animal|plant|fung|zoo|botan|insect|bird|fish/,'mushroom'],[/earth|environ|landscape|geol|mountain|weather|climat/,'mountain'],[/space|astro|star|moon|planet/,'sunmoon'],[/physic|chem|alchem/,'alembic'],[/math|geomet|logic/,'divider'],[/comput|software|data/,'astrolabe'],[/tech|engineer|machine|invent/,'gear'],[/medic|health|disease|anatom/,'mortar'],[/women/,'rose'],[/people|biograph/,'monk'],[/society|culture|custom/,'keys'],[/place|europe|asia|africa|americ|oceania|region|geograph|countr|city/,'orb'],[/science|nature/,'sunmoon'],[/note|essay|read/,'quill']];
function iconFor(...names){
  for(const n of names){const s=String(n||'').toLowerCase();for(const [re,ic] of ICON_RULES)if(re.test(s))return ic}
  return 'fleur';
}
const iconOf=n=>{const c=catOf(n);return iconFor(c.f,c.s)};
const icoSvg=(name,cls='ico')=>`<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true"><use href="#i-${name}"/></svg>`;

document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${Object.entries(ICONS).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 32 32"><g fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${v}</g></symbol>`).join('')}
<symbol id="tile" viewBox="0 0 60 60"><rect width="60" height="60" fill="#5b79b4"/><rect x="3.5" y="3.5" width="53" height="53" fill="none" stroke="#d5def0" stroke-width="1.6"/>
<g fill="#4d7a43" stroke="#2f4f2a" stroke-width=".6">${[45,135,225,315].map(a=>`<ellipse cx="30" cy="11" rx="4.6" ry="10" transform="rotate(${a} 30 30)"/>`).join('')}</g>
<g fill="var(--petal,#f3e3a2)" stroke="#7a6630" stroke-width=".6">${[0,72,144,216,288].map(a=>`<ellipse cx="30" cy="20" rx="6" ry="9.5" transform="rotate(${a} 30 30)"/>`).join('')}</g>
<circle cx="30" cy="30" r="4.2" fill="#c0392b" stroke="#f3e3a2" stroke-width="1"/></symbol>
<symbol id="bloom" viewBox="-10 -10 20 20"><g fill="var(--petal,#c98aa8)" stroke="var(--ink)" stroke-width=".5">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-4.6" rx="2.9" ry="4.4" transform="rotate(${a})"/>`).join('')}</g><circle r="2.2" fill="var(--gold)" stroke="var(--ink)" stroke-width=".5"/></symbol>
<symbol id="hare" viewBox="0 0 64 64"><g fill="#d9b25c" stroke="#6d4f16" stroke-width="1.2" stroke-linejoin="round"><path d="M22 14c-3-8 1-13 4-12s3 8 1 14z"/><path d="M29 15c1-9 6-12 8-10s-1 9-5 14z"/><path d="M14 52c-4-10 2-22 14-24 4-6 12-8 16-3 3 4 1 8-3 9 6 5 8 13 3 18H16z"/><circle cx="38" cy="27" r="1.6" fill="#23336e" stroke="none"/><path d="M12 50c-4 0-6-3-4-5 2-1 4 0 5 2" fill="#f3e7c9"/></g><path d="M6 58c10-4 20-4 30 0s18 2 24-2" fill="none" stroke="#86a96f" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="44" cy="55" rx="2.4" ry="5" transform="rotate(50 44 55)" fill="#86a96f"/></symbol>
</defs></svg>`);

/* ---------- small shared bits ---------- */
let toastT;
function toast(msg,undo){
  let el=$('#toast');
  if(!el){document.body.insertAdjacentHTML('beforeend','<div class="toast" id="toast" role="status" hidden><span id="tmsg"></span><button type="button" id="tundo">Undo</button></div>');el=$('#toast')}
  el.hidden=false;$('#tmsg').textContent=msg;$('#tundo').hidden=!undo;
  $('#tundo').onclick=()=>{undo&&undo();el.hidden=true};
  clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,6500);
}
