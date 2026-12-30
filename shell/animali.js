/* Animali condivisi: ANIMALI.gatto = [colore di sfondo, disegno SVG in un quadrato 100x100] */
window.ANIMALI = (() => {
const B = '#2b2440';
const o = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const e = (x, y, a, b, f, g = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${g} ${x} ${y})"/>`;
const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
const l = (d, w = 2.6, c = B) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const due = f => f(1) + `<g transform="matrix(-1 0 0 1 100 0)">${f(1)}</g>`;      // disegna i due lati
const occhi = (x = 36, y = 48, r = 5.5) => o(x, y, r, B) + o(100 - x, y, r, B) + o(x + 2, y - 2, r * .36, '#fff') + o(102 - x, y - 2, r * .36, '#fff');
const guance = (x = 26, y = 62, c = '#ff8fa0') => `<g opacity=".6">${o(x, y, 5.5, c)}${o(100 - x, y, 5.5, c)}</g>`;
const bocca = y => l(`M50 ${y}v4M50 ${y + 4}q-5 6-10 1M50 ${y + 4}q5 6 10 1`);
const ANIMALI = {
  gatto: ['#8fd3f4', due(() => p('M20 48 20 14 46 30z', '#f59a3c') + p('M25 34 25 22 36 29z', '#ffc9b0')) + e(50, 56, 34, 30, '#f59a3c') + p('M44 27h12l-6 14z', '#d97720') + e(50, 68, 16, 12, '#fff1de') + occhi() + p('M45 60h10l-5 6z', '#e8607a') + bocca(65) + due(() => l('M24 62 8 58M24 68 9 71', 2))],
  cane: ['#ffd98a', e(50, 54, 31, 32, '#c98b55') + e(38, 46, 13, 15, '#fff1de') + due(() => e(20, 50, 11, 24, '#8a5630', 14)) + e(50, 68, 18, 14, '#fff1de') + occhi(37, 47) + e(50, 61, 8, 5.5, B) + l('M50 66v4M41 71q9 7 18 0') + p('M45 74h10v6a5 5 0 0 1-10 0z', '#f2708a')],
  coniglio: ['#c9b6f2', due(() => e(35, 26, 9, 23, '#fff', -8) + e(35, 27, 4.5, 16, '#ffb3c4', -8)) + e(50, 62, 30, 27, '#fff') + occhi(38, 57) + guance(29, 69) + p('M46 65h8l-4 5z', '#f2708a') + bocca(69) + '<rect x="45.500" y="76" width="9" height="8" rx="2" fill="#fff" stroke="#2b2440" stroke-width="1.600"/>'],
  maiale: ['#a8e0b0', due(() => p('M18 40 20 16 42 28z', '#f7879f')) + e(50, 55, 34, 31, '#ffabbd') + occhi(33, 46) + guance(23, 62, '#f2607f') + e(50, 61, 15, 11, '#f7879f') + e(44.500, 61, 3, 4.500, '#b3455f') + e(55.500, 61, 3, 4.500, '#b3455f') + l('M40 77q10 7 20 0')],
  rana: ['#ffc2d6', due(() => o(30, 30, 15, '#58b947') + o(30, 29, 10, '#fff') + o(32, 30, 5.500, B) + o(34, 28, 2, '#fff')) + e(50, 60, 38, 27, '#58b947') + e(50, 73, 26, 13, '#bfe89a') + guance(22, 60) + l('M26 61q24 22 48 0', 3.400) + o(46, 51, 1.500, B) + o(54, 51, 1.500, B)],
  leone: ['#9be0dc', Array.from({ length: 12 }, (_, i) => o(50 + Math.cos(i * Math.PI / 6) * 31, 54 + Math.sin(i * Math.PI / 6) * 31, 12, i % 2 ? '#c4581f' : '#d96c28')).join('') + due(() => o(27, 31, 8, '#f7b844')) + e(50, 55, 28, 27, '#f7b844') + e(50, 66, 14, 11, '#fff1de') + occhi(39, 49) + p('M44 57h12l-6 7z', '#8a3d1c') + bocca(63)],
  elefante: ['#ffe08a', due(() => e(19, 47, 18, 23, '#8d9cc4') + e(20, 48, 11, 16, '#f2b3c6')) + e(50, 46, 28, 28, '#a3b1d6') + occhi(38, 42) + guance(33, 54) + `<path d="M50 54q-1 22 3 29 8 9 17 1" fill="none" stroke="#a3b1d6" stroke-width="15" stroke-linecap="round"/>` + l('M43 65h12M45 74h12', 2, '#8292bd')],
  panda: ['#b8e07a', due(() => o(24, 27, 12, B)) + e(50, 55, 34, 31, '#fff') + due(() => e(35, 50, 10, 12, B, 24)) + due(() => o(37, 49, 4.500, '#fff') + o(38, 50, 2.500, B)) + guance(24, 66) + e(50, 62, 5.500, 4, B) + bocca(65)],
  pulcino: ['#8fc4f7', l('M50 22q-9-9-4-15M50 22q0-9 7-13', 4, '#f0a81e') + e(50, 57, 33, 34, '#ffd84d') + due(() => e(17, 62, 8, 15, '#f7c02e', 18)) + occhi(36, 50) + guance(27, 62, '#ff9a5c') + p('M39 59q11-9 22 0-11 14-22 0z', '#f5803c') + l('M40 60h20', 2, '#c95a1c')],
  mucca: ['#f7b58f', due(() => p('M30 30q-12-4-10-19 8 9 19 13z', '#f2dcae') + e(16, 41, 13, 7.500, '#5a4a52', 18)) + e(50, 50, 29, 30, '#fff') + p('M52 21q24 0 26 26-9 12-20 5-10-12-6-31z', '#5a4a52') + o(37, 46, 5.500, B) + o(39, 44, 2, '#fff') + o(63, 46, 6.500, '#fff') + o(63, 46, 5, B) + o(65, 44, 1.800, '#fff') + e(50, 71, 24, 15, '#ffb3c4') + e(41, 68, 3, 4, '#c25f7c') + e(59, 68, 3, 4, '#c25f7c') + l('M41 77q9 6 18 0')],
  pinguino: ['#f5a3b5', e(50, 56, 34, 36, '#36466e') + due(() => e(37, 52, 15, 18, '#fff')) + e(50, 72, 23, 17, '#fff') + occhi(37, 48) + guance(29, 62) + p('M41 57q9-6 18 0l-9 11z', '#ffa52e')],
  volpe: ['#d3ecc0', due(() => p('M14 50 17 10 46 30z', '#e8602c') + p('M21 34 22 20 34 29z', '#4a2b35')) + p('M50 24q32 0 38 28-12 28-38 38-26-10-38-38 6-28 38-28z', '#e8602c') + due(() => p('M12 52q22-4 38 22v16q-26-10-38-38z', '#fff1de')) + occhi(35, 51) + o(50, 78, 6, B)],
};
return ANIMALI;
})();
