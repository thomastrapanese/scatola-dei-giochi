/* La Banda delle Ruote: i personaggi condivisi. Va caricato dopo animali.js.
     BANDA.chi.gatto           la scheda: nome, ruolo, colore, numero, macchina, aereo, strumento, piatto,
                               pizza (ingredienti), gelato (palline dall'alto), colorePreferito, adora, paura, dice
     BANDA.figura('gatto')     disegno intero (SVG)       BANDA.testa('gatto')   solo la testa, in un quadrato 100x100
     BANDA.muso('gatto')       il contenuto SVG della testa con l'accessorio, dentro 0 0 100 100: occhi e bocca stanno dove li mette
                               ANIMALI, quindi nei giochi si usa al posto di ANIMALI.gatto[1]. Accetta anche mucca e volpe (senza accessorio)
     BANDA.segno('gatto')      solo l'accessorio, nella stessa posizione di muso
     BANDA.aereo('gatto')      il suo aereo, col pilota   BANDA.piatto('gatto')  il suo piatto preferito
     BANDA.pizza('gatto')      la sua pizza               BANDA.gelato('gatto')  il suo gelato
     BANDA.borbotto(felice)    la nuvoletta dispettosa: imbronciata, oppure felice con l'arcobaleno (a fine gioco)
     BANDA.foto(svg, 400)      trasforma un disegno in immagine larga 400, per canvas: c.drawImage(foto, x, y, w, h) quando foto.complete
     BANDA.strumento('panda')  solo tamburo, pianoforte, piatti e maracas: gli altri li disegna orchestra-animali
   "macchina" usa le stesse voci di Brum Brum (body, color, deco, wheel, hat, num). La mucca e la volpe sono comparse. */
window.BANDA = (() => {
const I = '#2b2440';
const e = (x, y, a, b, f, g = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${g} ${x} ${y})"/>`;
const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
const l = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const r = (x, y, w, h, q, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
const g = (x, y, k, s, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`;
const svg = (box, s, nome) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" role="img" aria-label="${nome}">${s}</svg>`;
const sciarpa=(f,g)=>p('M48 110Q80 128 112 110L114 122Q80 142 46 122Z',f)+p('M98 122L114 120 120 154 103 157Z',f)+l('M103 148L119 145',g,5);
const giro='M36 150Q42 170 80 170 118 170 124 150',tratto=(c,w,x='')=>`<path d="${giro}" pathLength="100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
const salvagente=tratto('#c9d2e6',25)+tratto('#fff',21)+[10,37,64,91].map(x=>`<path d="${giro}" pathLength="100" fill="none" stroke="#f2453d" stroke-width="21" stroke-dasharray="13 200" stroke-dashoffset="${6.5-x}"/>`).join('')+`<path d="M38 147Q46 163 80 163 114 163 122 147" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" stroke-linecap="round"/>`+e(43,138,10,21,'#7f93b8',38)+e(117,138,10,21,'#7f93b8',-38);

/* ===== Le schede. testa = accessorio sulla faccia 100x100; collo e corpo = nella figura 144x194; base = dove finisce la faccia ===== */
const FOCA = ['#9be0dc',e(50,52,33,32,'#7f93b8')+e(38,30,12,5,'#ffffff30',-25)+e(36,47,6,6.5,I)+e(64,47,6,6.5,I)+e(38,45,2.2,2.2,'#fff')+e(66,45,2.2,2.2,'#fff')+`<g opacity=".6">${e(25,60,5.5,5.5,'#ff8fa0')}${e(75,60,5.5,5.5,'#ff8fa0')}</g>`+l('M34 63L15 59M34 68L17 72M66 63L85 59M66 68L83 72',I,2)+e(42,66,11,9,'#c3d0e6')+e(58,66,11,9,'#c3d0e6')+e(50,59,6,4.2,I)+l('M50 63V68M42 71Q46 76 50 71 54 76 58 71',I,2.4)+[[39,65],[43,68],[57,68],[61,65]].map(([x,y])=>e(x,y,1,1,I)).join('')];
const ORSO = ['#ffe3b8',[22,78].map(x=>e(x,29,14,14,'#a9714b')+e(x,30,8,8,'#e3b48f')).join('')+e(50,55,39.5,35,'#a9714b')+e(50,68,20,15,'#f3d6b8')+[33.5,66.5].map(x=>e(x,50,5.5,6,I)+e(x+2,48,2.1,2.1,'#fff')).join('')+`<g opacity=".6">${e(23,62,5.5,5.5,'#ff8fa0')}${e(77,62,5.5,5.5,'#ff8fa0')}</g>`+e(50,60,7.5,5.2,I)+l('M50 64V68M42 69Q46 74 50 69 54 74 58 69',I,2.4)];
const FACCE = { foca: FOCA, orso: ORSO }; // non stanno in ANIMALI, perché alcuni giochi usano tutte le sue voci
const faccia = k => (FACCE[k] || ANIMALI[k])[1];
const chi = {
  gatto: { nome:'Zenzero', ruolo:'pilota', colore:'#e8303c', numero:3,
    macchina:{nome:'Zip',body:'zip',color:'#12b5c9',deco:'saette',wheel:'stella',hat:'niente',num:3},
    aereo:'Razzo Rosso', strumento:'violino', piatto:'Spaghetti al pomodoro', adora:'le gare e le curve veloci', paura:'l’acqua del bagnetto', dice:'Pronti, partenza… miao!',
    colorePreferito:'rosso', pizza:'Al pesciolino', ingredienti:['pesce'], gelato:'Fiordilatte e amarena', palline:['#c2274b', '#fffaf0'],
    base:86, pelo:'#f59a3c', pancia:'#fff1de',
    collo: sciarpa('#e8303c','#fff') },
  elefante: { nome:'Tobia', ruolo:'costruttore', colore:'#ffc81f', numero:9,
    macchina:{nome:'Tonfo',body:'rocco',color:'#8f5be8',deco:'saette',wheel:'fiore',hat:'bandiera',num:9},mezzo:'la ruspa Ruspina',
    aereo:'Elicottero gru', strumento:'tuba', piatto:'Torta di mele', adora:'costruire torri altissime', paura:'i topolini di peluche', dice:'Ci penso io!',
    colorePreferito:'giallo', pizza:'Ai funghi', ingredienti:['fungo'], gelato:'Nocciola e banana', palline:['#ffe27a', '#c99a63'],
    base:74, pelo:'#a3b1d6', pancia:'#c6d0ea',
    testa: p('M24 27Q26-3 50-3 74-3 76 27Z','#ffc81f')+p('M44-4H56V26H44Z','#ffe07a')+l('M19 27H81','#e5a300',6) },
  coniglio: { nome:'Lilla', ruolo:'aviatrice', colore:'#ff7ab0', numero:6,
    macchina:{nome:'Frullina',body:'zip',color:'#ff7eb0',deco:'stelle',wheel:'fiore',hat:'niente',num:6},
    aereo:'Aereo Nuvola', strumento:'flauto', piatto:'Carote croccanti', adora:'le capriole tra le nuvole', paura:'restare ferma', dice:'Più in alto!',
    colorePreferito:'rosa', pizza:'Margherita', ingredienti:['basilico'], gelato:'Fragola e vaniglia', palline:['#ff9db5', '#fff0b8'],
    base:89, pelo:'#fff', pancia:'#ffe3ea',
    testa: l('M20 45Q50 33 80 45','#7a4a2c',6)+['37','63'].map(x=>e(x,40,12,10,'#7a4a2c')+e(x,40,8.5,6.8,'#bdeaff')+e(x-3,38,2.5,2,'#fff')).join('') },
  panda: { nome:'Bambù', ruolo:'macchinista', colore:'#5fb84a', numero:0,
    macchina:{nome:'Lumaca',body:'tina',color:'#5fc43a',deco:'niente',wheel:'classica',hat:'niente',num:0},mezzo:'il trenino',
    aereo:'Mongolfiera', strumento:'tamburo', piatto:'Riso con germogli di bambù', adora:'i pisolini in carrozza', paura:'la sveglia', dice:'Con calma… ciuf!',
    colorePreferito:'verde', pizza:'Olive e basilico', ingredienti:['oliva', 'basilico'], gelato:'Cocco e cioccolato', palline:['#ffffff', '#6b3f28'],
    base:86, pelo:'#2b2440', pancia:'#fff',
    testa: p('M24 25Q22 5 50 5 78 5 76 25Z','#2f6fd0')+p('M23 22H77V31H23Z','#1d4b98')+p('M27 31Q50 43 73 31Z',I)+e(50,17,6,6,'#ffcf2e') },
  rana: { nome:'Gina', ruolo:'meccanica', colore:'#2f6fe4', numero:4,
    macchina:{nome:'Tiro',body:'tiro',color:'#2f6fe4',deco:'niente',wheel:'sorriso',hat:'sirena',num:4},
    aereo:'Biplano con le toppe', strumento:'xilofono', piatto:'Polpette con i piselli', adora:'smontare e rimontare tutto', paura:'le mani pulite', dice:'Un colpetto e va!',
    colorePreferito:'blu', pizza:'Olive e… un calzino!', ingredienti:['calzino', 'oliva'], gelato:'Pistacchio e menta', palline:['#8fe0c2', '#a9cf6a'],
    base:87, pelo:'#58b947', pancia:'#bfe89a',
    corpo: p('M56 128H104L108 172Q80 190 52 172Z','#2f6fe4')+l('M58 130L52 114M102 130L108 114','#2f6fe4',8)+p('M68 143H92V160H68Z','#1d4fb0')+l('M80 154V136M75 133V138H85V133','#e5e9f5',4) },
  pinguino: { nome:'Fiocco', ruolo:'cuoco', colore:'#ffffff', numero:5,
    macchina:{nome:'Tina',body:'tina',color:'#ff7eb0',deco:'arcobaleno',wheel:'classica',hat:'gelato',num:5},
    aereo:'Pizza volante', strumento:'pianoforte', piatto:'Lasagne', adora:'mescolare gusti stranissimi', paura:'il gelato che si scioglie', dice:'Assaggia, assaggia!',
    colorePreferito:'bianco', pizza:'Fragole e basilico', ingredienti:['fragola', 'basilico'], gelato:'Tutti i gusti insieme', palline:['#8fe0c2', '#ff9db5', '#ffe27a'],
    base:92, pelo:'#36466e', pancia:'#fff',piedi:'#f5803c',
    testa: p('M30 24Q14 20 20 7 27-4 38 0 50-12 62 0 73-4 80 7 86 20 70 24Z','#fff')+p('M30 18Q50 25 70 18V31Q50 38 30 31Z','#e9ecf7')+l('M40 8V16M50 5V17M60 8V16','#cfd5ea',2.5),
    collo: p('M52 112Q80 130 108 112L103 124 80 142 57 124Z','#e8303c')+[[68,124],[80,128],[92,124],[80,136]].map(([x,y])=>e(x,y,2.2,2.2,'#fff')).join('') },
  foca: { nome:'Ondina', ruolo:'pompiera', colore:'#4cc3ee', numero:7,
    macchina:{nome:'Nino',body:'nino',color:'#f4582c',deco:'niente',wheel:'classica',hat:'sirena',num:7},
    aereo:'Idrovolante', strumento:'piatti', piatto:'Bastoncini di pesce', adora:'schizzare tutti', paura:'il deserto', dice:'Splash, arrivo!',
    colorePreferito:'azzurro', pizza:'Pesciolini e olive', ingredienti:['pesce', 'oliva'], gelato:'Azzurro, gusto mare', palline:['#ffffff', '#7fd0f2'],
    base:84, pelo:'#7f93b8', pancia:'#c3d0e6',
    corpo: salvagente },
  cane: { nome:'Biscotto', ruolo:'esploratore', colore:'#f58634', numero:1,
    macchina:{nome:'Rocco',body:'rocco',color:'#5fc43a',deco:'fiamme',wheel:'classica',hat:'niente',num:1},
    aereo:'Deltaplano', strumento:'tromba', piatto:'Latte e biscotti', adora:'cercare tesori', paura:'i temporali', dice:'Seguite il mio naso!',
    colorePreferito:'arancione', pizza:'Al salame', ingredienti:['salame'], gelato:'Crema e biscotto', palline:['#fff0b8', '#d9a566'],
    base:86, pelo:'#c98b55', pancia:'#fff1de',
    testa: p('M23 33Q22 8 50 8 78 8 77 33Z','#2fa36b')+p('M50 8Q62 16 62 33H38Q38 16 50 8Z','#4cc488')+p('M22 30Q50 22 78 30 86 36 80 39 50 29 20 39 14 36 22 30Z','#1d7a4d')+e(50,8,4,3,'#1d7a4d') },
  maiale: { nome:'Rosetta', ruolo:'contadina', colore:'#e0409a', numero:8,
    macchina:{nome:'Bombo',body:'bombo',color:'#ffb01f',deco:'pois',wheel:'fiore',hat:'niente',num:8},
    aereo:'Aereo innaffiatoio', strumento:'fisarmonica', piatto:'Pannocchia al burro', adora:'le pozzanghere di fango', paura:'le cose lasciate nel piatto', dice:'Chi ha fame?',
    colorePreferito:'fucsia', pizza:'Dell’orto', ingredienti:['peperone', 'fungo', 'basilico'], gelato:'Pesca e lampone', palline:['#ffb98a', '#e8457a'],
    base:86, pelo:'#ffabbd', pancia:'#ffd0da',
    testa: p('M29 27Q29 2 50 2 71 2 71 27Z','#f6cf6b')+e(50,28,40,8,'#e9b949')+p('M29 20Q50 27 71 20V27Q50 34 29 27Z','#e8303c')+[0,1,2,3,4].map(i=>e(68+5*Math.cos(i*1.257),22+5*Math.sin(i*1.257),3.6,3.6,'#fff')).join('')+e(68,22,3,3,'#ffc81f') },
  leone: { nome:'Ruggero', ruolo:'cantante', colore:'#dba514', numero:2,
    macchina:{nome:'Luna',body:'luna',color:'#8f5be8',deco:'stelle',wheel:'stella',hat:'corona',num:2},
    aereo:'Aereo Reale', strumento:'chitarra', piatto:'Budino con la panna', adora:'gli applausi', paura:'il vento che spettina la criniera', dice:'E ora… tutti insieme!',
    colorePreferito:'oro', pizza:'Salame e peperoni', ingredienti:['salame', 'peperone'], gelato:'Mango e caramello', palline:['#ffb52e', '#c97a2e'],
    base:97, pelo:'#f7b844', pancia:'#fff1de',
    testa: p('M29 25L25 0 39 11 50-6 61 11 75 0 71 25Q50 31 29 25Z','#ffd21f')+p('M29 25L28 18Q50 25 72 18L71 25Q50 31 29 25Z','#e5a300')+e(50,14,4,4,'#e8303c')+e(37,17,2.6,2.6,'#2f9be8')+e(63,17,2.6,2.6,'#2f9be8') },
  orso: { nome:'Bruno', ruolo:'dottore', colore:'#14b8a6', numero:10,
    macchina:{nome:'Cerotto',body:'luna',color:'#f7f3ff',deco:'pois',wheel:'classica',hat:'sirena',num:10},
    aereo:'Aereo Ambulanza', strumento:'maracas', piatto:'Frittelle al miele', adora:'mettere cerotti ai peluche', paura:'il solletico sotto le zampe', dice:'Un bacino e passa tutto!',
    colorePreferito:'turchese', pizza:'Del bosco', ingredienti:['fungo', 'oliva'], gelato:'Miele e mirtillo', palline:['#ffc64a', '#7d74d8'],
    base:90, pelo:'#a9714b', pancia:'#f3d6b8',
    testa: l('M15 41Q50 17 85 41','#14b8a6',6)+e(50,28,11,11,'#93a4bd')+e(50,28,8,8,'#eef6fd')+e(47.5,25.5,2.4,2.4,'#fff'),
    corpo: p('M55 122Q80 132 105 122 120 134 119 160 118 184 100 187L82 186V146L80 140 78 146V186L60 187Q42 184 41 160 40 134 55 122Z','#fff')+l('M80 144V185','#cfdcea',2.5)+g(101,162,.3,p('M0 40C-60 0-42-40-18-36Q-4-33 0-18Q4-33 18-36C42-40 60 0 0 40Z','#ff5c7c')),
    collo: l('M58 116Q58 138 76 140 100 140 102 116M78 140Q80 150 72 153','#14b8a6',4.5)+e(70,155,6.5,6.5,'#93a4bd')+e(70,155,3.5,3.5,'#eef6fd') },
  pulcino: { nome:'Briciola', ruolo:'piccolo della Banda', colore:'#8a3fe0', numero:'½',
    macchina:{nome:'Puntino',body:'bombo',color:'#12b5c9',deco:'arcobaleno',wheel:'sorriso',hat:'festa',num:'½'},
    aereo:'Aeroplanino di carta', strumento:'triangolo', piatto:'Pane a briciole', adora:'giocare a nascondino', paura:'il buio, ma solo un pochino', dice:'Pio! Cucù!',
    colorePreferito:'viola', pizza:'Solo mozzarella', ingredienti:[], gelato:'Una pallina di limone', palline:['#fff08a'],
    base:91, pelo:'#ffd84d', pancia:'#ffeb9c',piedi:'#f5803c',
    collo: l('M64 114Q80 124 96 114','#8a3fe0',6)+p('M80 121L62 111V131Z','#8a3fe0')+p('M80 121L98 111V131Z','#8a3fe0')+e(80,121,5,5,'#b98af2') },
};
/* Accessori dentro il quadrato 100x100 della faccia: i cappelli si abbassano un poco, chi porta l'accessorio sul corpo ne ha uno piccolo sotto il mento */
const MENTO = {
  gatto: p('M25 80Q50 93 75 80L77 89Q50 104 23 89Z','#e8303c') + p('M61 91L72 88 76 100H64Z','#e8303c') + l('M65 97L74 95','#fff',2.5),
  rana: l('M34 82L30 97M66 82L70 97','#2f6fe4',7) + p('M31 88H69L72 100H28Z','#2f6fe4'),
  foca: l('M25 78Q50 108 75 78','#c9d2e6',13) + l('M25 78Q50 108 75 78','#fff',10.5) + `<path d="M25 78Q50 108 75 78" pathLength="100" fill="none" stroke="#f2453d" stroke-width="10.5" stroke-dasharray="14 22" stroke-dashoffset="-7"/>`,
  pulcino: p('M50 91L33 82V100Z','#8a3fe0') + p('M50 91L67 82V100Z','#8a3fe0') + e(50,91,5,5,'#b98af2'),
};
const cappello = k => chi[k].testa ? `<g transform="matrix(1 0 0 .8 0 6)">${chi[k].testa}</g>` : '';
const segno = k => MENTO[k] || (k === 'coniglio' || k === 'orso' ? chi[k].testa : chi[k] ? cappello(k) : '');
const muso = k => k === 'rana' || k === 'foca' ? segno(k) + faccia(k) : faccia(k) + segno(k); // salopette e salvagente stanno dietro al mento
const capo = k => faccia(k) + (chi[k].testa || '');
function figura(k) {
  const b = chi[k], z = b.piedi || b.pelo;
  return svg('8 6 144 194', e(80,193,46,7,'#00000028') + e(61,186,18,11,z) + e(99,186,18,11,z) + e(46,140,11,24,b.pelo,28) + e(114,140,11,24,b.pelo,-28) + e(80,150,38,37,b.pelo) + e(80,155,24,27,b.pancia) + (b.corpo || '') + g(20, 126 - b.base * 1.2, 1.2, capo(k)) + g(0, 10, 1, b.collo || ''), b.nome);
}

/* ===== Aerei: 200x150, guardano a destra ===== */
const STELLA = 'M0-20L6-7 20-6 9 3 13 17 0 9-13 17-9 3-20-6-6-7Z', CORONA = 'M-18 12L-22-12-9-2 0-18 9-2 22-12 18 12Z';
const pilota = (k, x, y, d) => g(x - d / 2, y - d / 2, d / 100, capo(k)); // x,y = centro della faccia
const elica = e(176,89,10,10,'#ffcf2e') + e(185,89,5,34,'#ffffffb0') + e(185,89,5,5,I);
const ruote = r(84,112,6,20,2,I) + r(126,112,6,20,2,I) + e(87,134,11,11,I) + e(129,134,11,11,I) + e(87,134,4,4,'#fff') + e(129,134,4,4,'#fff');
const fusoliera = (c, s) => p('M20 48Q34 42 44 52L72 84 26 94Z', s) + p('M20 80Q66 64 120 64 176 64 176 91 176 118 120 118 70 118 20 80Z', c) + p('M40 92Q80 104 174 100 168 118 120 118 74 118 40 92Z', '#ffffff40');
const ala = s => r(66,92,72,17,8,s);
const AEREI = {
  gatto: k => p('M26 92L0 84 14 94 -2 102 26 104Z','#ffcf2e') + p('M34 84L16 40H40L74 78Z','#b3262d') + pilota(k,112,52,62) + p('M22 96Q48 74 112 74 172 76 198 100 170 116 112 116 46 116 22 96Z','#ef3a3a') + p('M34 104Q90 112 190 102 168 116 112 116 56 116 34 104Z','#ffffff40') + p('M96 98H142L84 134H62Z','#b3262d') + p('M172 84Q190 90 198 100L176 102Z','#fff') + g(62,95,.55,p(STELLA,'#fff')),
  elefante: k => l('M104 40V18','#5a647d',6) + r(28,12,152,9,4.5,'#5a647d') + e(104,16,10,7,I) + p('M70 78L14 66V80L74 100Z','#e5a300') + l('M14 56V92','#5a647d',6) + e(112,82,54,40,'#ffc81f') + p('M112 48Q160 50 163 82H112Z','#dff3ff') + `<g transform="translate(0 6)">${pilota(k,110,68,60)}</g>` + p('M60 88H166Q160 122 112 122 66 122 60 88Z','#ffc81f') + r(62,96,100,8,4,'#fff') + l('M84 122V134M138 122V134M70 135H154','#5a647d',6) + l('M110 122V140',I,3) + r(100,138,20,12,2,'#c98a4e'),
  coniglio: k => pilota(k,104,54,64) + fusoliera('#ff7ab0','#cf4584') + ala('#cf4584') + l('M138 66Q144 54 138 44','#dff3ff',6) + g(56,82,.55,p(STELLA,'#fff')) + ruote + elica,
  panda: k => `<g transform="translate(0 -2)">` + p('M44 50Q44 2 100 2 156 2 156 50 156 76 118 98H82Q44 76 44 50Z','#5fb84a') + p('M78 50Q78 2 100 2 122 2 122 50 122 76 108 98H92Q78 76 78 50Z','#d8f3b0') + l('M84 98L80 118M116 98L120 118','#7a4a2c',3) + pilota(k,100,112,44) + r(74,122,52,28,7,'#b97a44') + l('M76 132H124M76 141H124','#8a5530',3) + '</g>',
  rana: k => l('M78 40V92M128 40V92','#7a4a2c',5) + pilota(k,102,56,54) + fusoliera('#2f6fe4','#1d4fb0') + r(54,24,100,15,7,'#1d4fb0') + ala('#1d4fb0') + g(52,84,1,r(-9,-9,18,18,3,'#ffcf2e') + l('M-5-5L5 5M5-5L-5 5',I,2),12) + g(146,102,1,r(-8,-8,16,16,3,'#ff7ab0') + l('M-4-4L4 4M4-4L-4 4',I,2),-14) + ruote + elica,
  pinguino: k => p('M58 86Q58 26 100 26 142 26 142 86Z','#bfeaff') + pilota(k,100,64,54) + e(100,100,92,30,'#c98a4e') + e(100,94,92,28,'#e9b565') + e(100,92,78,21,'#e8433a') + e(100,91,72,18,'#fff0b8') + [[48,90],[76,100],[104,86],[128,99],[152,89]].map(([x,y]) => g(x,y,.3,p('M0 28C-30 10-28-16-12-17Q0-19 0-13Q0-19 12-17C28-16 30 10 0 28Z','#ef3b52') + p('M-14-16L0-26 14-16 0-8Z','#3f9e3f'))).join('') + [30,65,100,135,170].map(x => e(x,x === 100 ? 125 : x === 30 || x === 170 ? 112 : 122,6,5,'#ffcf2e')).join(''),
  foca: k => pilota(k,104,58,60) + fusoliera('#2fb5c9','#1b8294') + r(52,60,24,8,4,'#1b8294') + ala('#f2453d') + r(84,92,14,17,0,'#fff') + r(112,92,14,17,0,'#fff') + l('M84 116V130M130 116V130','#5a647d',5) + p('M50 128H164Q158 144 146 144H66Q54 144 50 128Z','#fff') + p('M55 136H160Q155 144 146 144H66Q59 144 55 136Z','#f2453d') + elica + l('M8 148q10-7 20 0t20 0M150 148q10-7 20 0t20 0','#2f9be0',4),
  cane: k => p('M8 62L112 8 196 58 104 44Z','#2fa36b') + p('M112 8L196 58 104 44Z','#1d7a4d') + p('M60 53L112 8 104 44Z','#ffe08a') + l('M104 44L74 104M104 44L138 104M74 104H138','#5a647d',4) + e(66,112,38,16,'#c98b55',-6) + l('M34 116L12 122M38 108L16 108','#c98b55',12) + pilota(k,112,96,62) + l('M88 116L84 104','#c98b55',12),
  maiale: k => pilota(k,102,56,60) + fusoliera('#ffd23c','#d99a12') + ala('#5fb84a') + g(52,84,1,[0,1,2,3,4].map(i => e(7*Math.cos(i*1.257),7*Math.sin(i*1.257),5,5,'#fff')).join('') + e(0,0,4,4,'#f2453d')) + r(62,116,80,9,4,'#5a647d') + [70,86,102,118,134].map((x,i) => l(`M${x} ${131 + i % 2 * 4}l-4 9`,'#4db5ff',5)).join('') + elica,
  leone: k => l('M2 70H22M-4 84H16M4 98H22','#ffd21f',5) + pilota(k,104,56,64) + fusoliera('#8f5be8','#6236b8') + ala('#ffd21f') + g(54,83,.6,p(CORONA,'#ffd21f')) + e(148,82,5,5,'#ffe27a') + e(136,76,3,3,'#ffe27a') + ruote + elica,
  orso: k => pilota(k,104,56,60) + fusoliera('#f4f8ff','#14b8a6') + ala('#14b8a6') + g(52,83,.32,p('M0 40C-60 0-42-40-18-36Q-4-33 0-18Q4-33 18-36C42-40 60 0 0 40Z','#ff5c7c')) + l('M138 66Q144 54 138 44','#dff3ff',6) + r(140,52,10,14,4,'#2f8bff') + ruote + elica,
  pulcino: k => p('M8 66L192 40 92 112Z','#fff') + pilota(k,92,46,56) + p('M8 66L192 40 70 84Z','#f1f4ff') + p('M70 84L192 40 92 112Z','#c9d2ec') + p('M70 84L92 112 78 120Z','#aab6da') + l('M4 96q16-10 28 0t26 4','#ffffffb0',4),
};

/* ===== Piatti preferiti: 100x100 ===== */
const PIATTO = e(50,64,46,24,'#00000022') + e(50,60,46,24,'#fff') + e(50,59,35,16,'#e3e9f5');
const ciotola = f => p('M10 52H90Q88 88 62 90H38Q12 88 10 52Z',f) + e(50,52,40,13,'#fff');
const vapore = l('M38 24q-6-7 0-13M52 20q-6-7 0-13M66 24q-6-7 0-13','#ffffffc0',4);
const PIATTI = {
  gatto: () => PIATTO + p('M22 60Q22 34 50 32 78 34 78 60 66 70 50 70 34 70 22 60Z','#ffd873') + l('M28 58q10-18 24-8t20 4M30 50q14-14 32-4M36 64q14-10 30-2','#e5a93a',3) + p('M34 42Q50 26 66 42 62 52 50 50 38 52 34 42Z','#e8303c') + e(44,38,5,5,'#a8481c') + e(56,40,5,5,'#a8481c') + p('M50 34Q58 22 66 28 62 36 50 34Z','#3f9e3f') + vapore,
  elefante: () => PIATTO + p('M20 40H80V58Q80 68 50 68 20 68 20 58Z','#d9954a') + e(50,40,30,12,'#f2c274') + [[34,40],[44,36],[56,36],[66,40],[56,44],[44,44]].map(([x,y]) => p(`M${x-6} ${y}Q${x} ${y-8} ${x+6} ${y}Z`,'#e8433a') + p(`M${x-4.5} ${y}Q${x} ${y-5} ${x+4.5} ${y}Z`,'#fff3c4')).join('') + l('M24 52q6 6 13 0t13 0 13 0 13 0','#b5702a',3) + vapore,
  coniglio: () => PIATTO + [[34,-24],[50,0],[66,24]].map(([x,a]) => g(x,54,1,p('M-9-14Q0-20 9-14L1 18Q0 20-1 18Z','#f58634') + l('M-5-6H1M-1 2H5','#d9651a',2) + l('M0-17V-32M0-17L-8-29M0-17L8-29','#3f9e3f',4),a)).join(''),
  panda: () => ciotola('#2f6fd0') + p('M16 52Q22 28 50 28 78 28 84 52 68 60 50 60 32 60 16 52Z','#fff') + e(34,42,3,1.8,'#dfe5f2') + e(52,38,3,1.8,'#dfe5f2') + e(44,50,3,1.8,'#dfe5f2') + [[36,-14],[60,12]].map(([x,a]) => g(x,34,1,r(-5,-26,10,34,3,'#7cc456') + l('M-5-14H5M-5-2H5','#4f9a35',3) + p('M4-18Q18-28 22-16 12-10 4-18Z','#4f9a35'),a)).join('') + l('M22 70H78','#ffffff60',5),
  rana: () => PIATTO + [[36,50],[56,46],[48,60]].map(([x,y]) => e(x,y,12,11,'#8a4a24') + e(x - 3,y - 4,5,3,'#b5703c')).join('') + [[70,56],[76,62],[66,64],[73,68],[62,70],[26,64],[31,69]].map(([x,y]) => e(x,y,4.5,4.5,'#5fb84a')).join('') + vapore,
  pinguino: () => PIATTO + p('M20 40L58 30 84 42V60L48 72 20 58Z','#e9b565') + p('M20 40L58 30 84 42 48 54Z','#ffd873') + p('M26 40L57 32 76 42 48 51Z','#e8433a') + p('M34 40Q46 34 56 36 66 38 66 42 56 46 48 47 38 45 34 40Z','#fff3c4') + l('M20 46L48 60 84 48M20 53L48 67 84 55','#e8433a',3.500) + l('M20 49.500L48 63.500 84 51.500','#fff3c4',2) + p('M50 38Q58 28 66 34 62 42 50 38Z','#3f9e3f') + vapore,
  foca: () => PIATTO + [[30,-8],[45,4],[60,-4]].map(([x,a]) => g(x,54,1,r(-7,-22,14,40,5,'#e39a2e') + r(-4,-19,5,34,3,'#f7c25e'),a)).join('') + p('M68 58A12 12 0 0 1 90 52Z','#ffe14a') + l('M72 57L86 53','#fff',2),
  cane: () => p('M54 26H88L84 84H58Z','#dff3ff') + p('M56 40H86.500L84 84H58Z','#fff') + e(71,40,15.500,4,'#eef4ff') + [[28,76,0],[34,60,12]].map(([x,y,a]) => g(x,y,1,e(0,0,22,9,'#b5702a') + e(0,-3,22,9,'#e0a45a') + [[-10,-4],[2,-6],[10,-1],[-2,0]].map(([q,w]) => e(q,w,2.600,2,'#6b3a1c')).join(''),a)).join(''),
  maiale: () => PIATTO + g(50,54,1,p('M-34 0Q-30-14 0-14 32-12 36 0 32 12 0 14-30 14-34 0Z','#ffcf2e') + [-9,-3,3,9].map(y => l(`M${-26 + Math.abs(y)} ${y}H${30 - Math.abs(y)}`,'#e5a300',1.500)).join('') + l('M-20-11V11M-11-13V13M-2-13V13M7-13V13M16-12V12M25-9V9','#e5a300',1.500) + p('M-14 4Q-44 16-46-4-34-20-16-10-32-2-14 4Z','#5fb84a') + r(-2,-16,14,10,2,'#fff3a8'),-16),
  leone: () => PIATTO + p('M28 62L36 32H64L72 62Q50 74 28 62Z','#7a4326') + e(50,32,14,5,'#96583a') + p('M34 34Q32 28 40 28 42 18 50 18 58 18 60 28 68 28 66 34 60 42 56 36 50 46 44 36 40 42 34 34Z','#fff') + e(50,15,6,6,'#e8303c') + l('M50 10Q52 3 58 3','#3f9e3f',2.500),
  orso: () => PIATTO + [62,54,46,38].map((y,i) => e(50 + (i % 2 ? 1.5 : -1),y + 3,29,9,'#c07a35') + e(50 + (i % 2 ? 1.5 : -1),y,29,9,'#f0be78')).join('') + p('M28 37Q34 29 50 29 68 29 73 37 73 41 69 41 67 41 67 52 63 57 60 52V44Q52 47 44 44V50Q41 55 38 50V42Q28 42 28 37Z','#ffb01f') + r(43,27,14,9,2,'#fff3a8') + vapore,
  pulcino: () => PIATTO + p('M26 56V34Q20 20 36 20H60Q76 20 70 34V56Q48 64 26 56Z','#c9853e') + p('M31 53V34Q27 25 38 25H58Q69 25 65 34V53Q48 59 31 53Z','#ffe3ac') + [[76,58],[82,64],[72,67],[60,70],[24,66],[34,70],[86,57],[48,73]].map(([x,y],i) => e(x,y,3 - i % 2,2.500 - i % 2 * .5,'#c9853e')).join(''),
};

/* ===== Pizza e gelato. Gli ingredienti hanno gli stessi nomi e disegni di Pizzeria Pazza ===== */
const INGREDIENTI = {
  salame: () => e(0,0,27,27,'#a82a35')+e(0,0,23,23,'#d9505a')+e(-9,-8,4,4,'#ffc9bd')+e(8,-11,3,3,'#ffc9bd')+e(11,5,4.5,4.5,'#ffc9bd')+e(-4,9,3.5,3.5,'#ffc9bd')+e(-14,4,2.5,2.5,'#ffc9bd')+e(2,-1,2.5,2.5,'#ffc9bd'),
  fungo: () => r(-8,-4,16,30,7,'#e9d3b4')+p('M-28 4C-30-34 30-34 28 4Q14 12 0 8Q-14 12-28 4Z','#e6c9a0')+p('M-19 0C-18-20 18-20 19 0Q10 5 0 2Q-10 5-19 0Z','#a87548'),
  oliva: () => e(0,0,25,23,'#3a2f55',0)+e(-3,-4,19,15,'#574a7d',0)+e(0,0,10,9,'#d8402f',0)+e(-12,-11,5,3,'#ffffff90',-34.38),
  basilico: () => g(-9,0,1,p('M0-29Q22-10 0 24Q-22-10 0-29Z','#3f9e3f')+l('M0-20V18M0-4L8-11M0 4L-8-4','#8fd66e',2.5),-40.11)+g(9,0,1,p('M0-29Q22-10 0 24Q-22-10 0-29Z','#3f9e3f')+l('M0-20V18M0-4L8-11M0 4L-8-4','#8fd66e',2.5),40.11),
  peperone: () => l('M-20-16Q-30 18 0 20T20-16Q10-26 0-14Q-10-26-20-16Z','#e39a10',13)+l('M-20-16Q-30 18 0 20T20-16Q10-26 0-14Q-10-26-20-16Z','#ffcf33',7),
  pesce: () => p('M12 0L30-16Q25 0 30 16Z','#2f7fd0')+p('M-10-14Q2-28 12-10Z','#2f7fd0')+e(-5,0,24,16,'#5bb0f2',0)+e(-6,6,16,7,'#bfe3ff',0)+e(-16,-4,6,6,'#fff')+e(-17,-4,3.3,3.3,'#22304a')+l('M-24 6q5 3 8 0M-2-7q5 6 0 12M7-6q4 5 0 10','#2b69ab',2.5),
  fragola: () => p('M0 28C-30 10-28-16-12-17Q0-19 0-13Q0-19 12-17C28-16 30 10 0 28Z','#ef3b52')+e(-12,-4,1.8,2.8,'#ffe08a',0)+e(0,-2,1.8,2.8,'#ffe08a',0)+e(12,-4,1.8,2.8,'#ffe08a',0)+e(-6,8,1.8,2.8,'#ffe08a',0)+e(6,8,1.8,2.8,'#ffe08a',0)+e(0,18,1.8,2.8,'#ffe08a',0)+p('M0-12L-17-20Q-6-24-3-22L0-30L3-22Q6-24 17-20Z','#4fae3c'),
  calzino: () => p('M-14-29H9V0Q9 6 20 9Q31 14 25 24Q20 28 8 27Q-15 26-15 6Z','#7c6cf0')+l('M-11-8H6M-11 3H7','#ffe36b',6)+r(-17,-31,29,11,5,'#fff')+p('M16 8Q31 13 25 24Q21 27 14 27Q10 16 16 8Z','#ff8fb3'),
};
const POSTI = [[50,29],[68,41],[66,62],[48,71],[31,60],[33,40],[50,50]];
const pizza = k => { const n = chi[k].ingredienti; return e(50,53,45,45,'#00000022') + e(50,50,45,45,'#d99a4e') + e(50,50,39,39,'#e8433a') + e(50,50,36,36,'#fff0b8') + [[38,30],[64,33],[70,52],[56,64],[34,68],[28,50],[48,42]].map(([x,y]) => e(x,y,7,5,'#ffffffb0',x * 7)).join('') + (n.length ? POSTI.map(([x,y],i) => g(x,y,.27,INGREDIENTI[n[i % n.length]](),i * 50 - 60)).join('') : ''); };
const gelato = k => { // la prima pallina è quella in cima
  const q = chi[k].palline, n = q.length, d = n === 1 ? 15 : n === 2 ? 17 : 13, passo = d * 1.1, giu = 52;
  const palla = (c, y) => e(50,y,d,d,c) + [-1,-.35,.35,1].map(a => e(50 + a * d * .8,y + d * .62,d * .34,d * .3,c)).join('') + e(50 - d * .4,y - d * .4,d * .28,d * .18,'#ffffffa0',-35);
  return p('M33 56H67L50 98Z','#e0a45a') + l('M39 66L59 78M36 60L52 90M61 66L41 78M64 60L48 90','#b97a35',2) + r(31,52,38,8,4,'#c98a4e') + q.map((c, i) => palla(c, giu - 6 - (n - 1 - i) * passo)).reverse().join('') + (n > 1 ? e(50,giu - 6 - (n - 1) * passo - d,4.500,4.500,'#e8303c') : '');
};

/* ===== Strumenti che l'orchestra non ha ancora: 100x100 ===== */
const STRUMENTI = {
  tamburo: () => p('M12 42V74Q12 90 50 90 88 90 88 74V42Z','#2f6fd0') + l('M14 48L31 84 50 50 69 84 86 48','#ffcf2e',4) + e(50,42,38,14,'#ffcf2e') + e(50,41,33,10.500,'#fff6e6') + l('M22 8L44 36M80 8L58 36','#b97a44',5) + e(45,37,5,5,'#8a5530') + e(57,37,5,5,'#8a5530'),
  pianoforte: () => p('M12 34Q12 10 40 10 62 10 66 24 70 34 88 34V50H12Z','#36466e') + p('M20 34Q20 17 40 17 56 17 60 28 64 38 80 40H20Z','#5a6fa8') + r(8,46,84,26,5,'#36466e') + r(13,52,74,15,2,'#fff') + [1,2,3,4,5,6].map(i => l(`M${13 + i * 10.570} 53V66`,'#c9d2e6',1.500)).join('') + [1,2,4,5,6].map(i => r(10.500 + i * 10.570,52,5,9,1,I)).join('') + l('M18 72V92M82 72V92','#36466e',6),
  maracas: () => [[34,-24,'#14b8a6'],[66,24,'#ff8a3d']].map(([x,a,f]) => g(x,40,1,r(-4,14,8,42,4,'#b97a44') + e(0,0,18,22,f) + l('M-16-6Q0 2 16-6M-17 5Q0 13 17 5','#fff',4) + e(-7,-13,4,3,'#ffffff90',-30),a)).join('') + l('M8 22L3 16M8 38H1M92 22L97 16M92 38H99','#ffcf2e',4),
  piatti: () => [[32,-20],[68,20]].map(([x,a]) => g(x,52,1,e(0,0,15,38,'#d9920f') + e(a < 0 ? 3 : -3,0,14,37,'#ffc83a') + e(a < 0 ? 4 : -4,0,8,24,'#ffdf85') + e(a < 0 ? 5 : -5,0,5,8,'#d9920f') + l(a < 0 ? 'M-13 0H-24' : 'M13 0H24','#e8303c',8),a)).join('') + l('M50 6V18M36 10L42 20M64 10L58 20','#fff',4),
};

/* ===== Borbotto fa dispetti ma non mette paura, e alla fine sorride sempre ===== */
function borbotto(felice) {
  const nuvola = `<g fill="${felice ? '#fff' : '#69739a'}">${[[-38,10,28],[38,10,28],[-17,-14,32],[20,-12,30],[0,14,34]].map(([x,y,q]) => `<circle cx="${x}" cy="${y}" r="${q}"/>`).join('')}</g>`;
  const arco = felice ? ['#ef4444','#ffcf2e','#3fb950','#2f7bea'].map((c, i) => l(`M${-76 + i * 7} 14A${76 - i * 7} ${76 - i * 7} 0 0 1 ${76 - i * 7} 14`, c, 7.500)).join('') : '';
  const viso = [-1,1].map(s => (felice ? l(`M${s * 20 - 9} -2Q${s * 20} -13 ${s * 20 + 9} -2`, I, 5) : e(s * 20,-3,10,10,'#fff') + e(s * 20 - 3,-1,5,5,I) + l(`M${s * 9} -13L${s * 32} -22`, I, 5)) + e(s * 35,12,7,7,'#ff8fa890')).join('');
  return svg('-84 -68 168 120', arco + nuvola + viso + (felice ? e(0,17,15,11,'#7a1f3d') + e(0,23,8,5,'#ff7a94') : l('M-13 23Q0 11 13 23', I, 5)), 'Borbotto');
}
function foto(disegno, w = 400) {
  const [, , a, b] = disegno.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number), m = new Image();
  m.src = 'data:image/svg+xml,' + encodeURIComponent(disegno.replace('<svg ', `<svg width="${w}" height="${Math.round(w * b / a)}" `)); return m;
}

return {
  chi, figura, borbotto, foto, muso, segno, facce: FACCE,
  testa: k => svg('0 -12 100 112', capo(k), chi[k].nome),
  aereo: k => svg('-6 -8 212 164', AEREI[k](k), chi[k].aereo),
  piatto: k => svg('0 0 100 100', PIATTI[k](), chi[k].piatto),
  pizza: k => svg('0 0 100 100', pizza(k), chi[k].pizza),
  gelato: k => svg('0 0 100 100', gelato(k), chi[k].gelato),
  strumento: k => STRUMENTI[chi[k].strumento] ? svg('0 0 100 100', STRUMENTI[chi[k].strumento](), chi[k].strumento) : '',
};
})();
