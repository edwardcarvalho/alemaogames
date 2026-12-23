// Desenha a ilustração do topo (consoles genéricos sobre um tatame) em src/assets/consoles.svg
import { writeFileSync } from 'node:fs';
const p = (u, v, z = 0) => [280 + 250 * u - 250 * v, 236 + 82 * u + 82 * v - z].map((n) => +n.toFixed(1)).join(' ');
const poly = (pts, attrs) => `<path d="M${pts.join('L')}z" ${attrs}/>`;
const linha = (pts, attrs) => `<path d="M${pts.join('L')}" fill="none" ${attrs}/>`;
const caixa = (u0, u1, v0, v1, z0, z1, [topo, esq, dir], traco) =>
  poly([p(u0, v0, z1), p(u1, v0, z1), p(u1, v1, z1), p(u0, v1, z1)], `fill="${topo}" ${traco}`) +
  poly([p(u0, v1, z1), p(u1, v1, z1), p(u1, v1, z0), p(u0, v1, z0)], `fill="${esq}" ${traco}`) +
  poly([p(u1, v0, z1), p(u1, v1, z1), p(u1, v1, z0), p(u1, v0, z0)], `fill="${dir}" ${traco}`);

let s = '';
// Tatame: peças em disposição tradicional (2:1), com espessura
s += poly([p(0, 1), p(1, 1), p(1, 1, -16), p(0, 1, -16)], 'fill="#0a4a63"');
s += poly([p(1, 0), p(1, 1), p(1, 1, -16), p(1, 0, -16)], 'fill="#07394e"');
const t = 1 / 3;
const pecas = [[0, 2 * t, 0, t], [2 * t, 1, 0, 2 * t], [t, 1, 2 * t, 1], [0, t, t, 1], [t, 2 * t, t, 2 * t]];
pecas.forEach(([a, b, c, d], i) => {
  s += poly([p(a, c), p(b, c), p(b, d), p(a, d)], `fill="${i % 2 ? '#0f5f7c' : '#12708f'}" stroke="#06263a" stroke-width="3" stroke-linejoin="round"`);
});
const claro = 'stroke="#5fe0ff" stroke-width="2.500" stroke-linejoin="round"';
const verde = 'stroke="#46f08c" stroke-width="2.500" stroke-linejoin="round"';
// Console em torre: duas placas claras com núcleo escuro
s += caixa(0.16, 0.5, 0.2, 0.25, 0, 218, ['#fff', '#dff6ff', '#a9dcee'], claro);
s += caixa(0.18, 0.48, 0.25, 0.33, 0, 204, ['#10263f', '#0a1a2e', '#0a1a2e'], claro);
s += caixa(0.16, 0.5, 0.33, 0.38, 0, 218, ['#fff', '#eefaff', '#a9dcee'], claro);
s += linha([p(0.44, 0.38, 60), p(0.44, 0.38, 24)], 'stroke="#0a1a2e" stroke-width="3" stroke-linecap="round"');
// Console em bloco: escuro, contorno verde
s += caixa(0.62, 0.86, 0.12, 0.38, 0, 150, ['#12304a', '#0a1a2e', '#081425'], verde);
for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
  const [x, y] = p(0.68 + i * 0.06, 0.185 + j * 0.065, 150).split(' ');
  s += `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.500" fill="#46f08c"/>`;
}
s += linha([p(0.66, 0.38, 118), p(0.76, 0.38, 118)], 'stroke="#46f08c" stroke-width="3" stroke-linecap="round"');
// Caixas de jogos empilhadas
s += caixa(0.14, 0.36, 0.62, 0.86, 0, 11, ['#1a78c2', '#12578f', '#0d416d'], claro);
s += caixa(0.16, 0.38, 0.6, 0.84, 11, 22, ['#2fbf6f', '#218b50', '#17663a'], verde);
s += caixa(0.13, 0.35, 0.61, 0.85, 22, 33, ['#ffc933', '#d9a41a', '#a87c0d'], 'stroke="#fff0b8" stroke-width="2" stroke-linejoin="round"');
// Controle
s += `<g transform="translate(268 268) scale(1.900)"><path d="M20 11h24c8 0 12.500 4.500 14 13l2.500 15c1.300 8-7.500 11-12 5l-6-8h-21l-6 8c-4.500 6-13.300 3-12-5L6 24c1.500-8.500 6-13 14-13z" fill="#0c2138" stroke="#5fe0ff" stroke-width="1.800" stroke-linejoin="round"/><path d="M18 17v8M14 21h8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><g fill="#46f08c"><circle cx="46" cy="16.800" r="1.900"/><circle cx="46" cy="25.200" r="1.900"/><circle cx="41.800" cy="21" r="1.900"/><circle cx="50.200" cy="21" r="1.900"/></g><g fill="#0a1a2e" stroke="#5fe0ff" stroke-width="1.300"><circle cx="25.500" cy="29.500" r="3.600"/><circle cx="38.500" cy="29.500" r="3.600"/></g><path d="M29.500 18h5" stroke="#ffc933" stroke-width="2" stroke-linecap="round"/></g>`;
writeFileSync(new URL('../src/assets/consoles.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 24 520 398" width="520" height="398" aria-hidden="true" focusable="false">${s.replace(/(\.\d*?[1-9])0+(?=["\s])/g, '$1')}</svg>\n`);
