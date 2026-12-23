// Gera a ilustração, a imagem de partilha (WhatsApp/Facebook/Instagram) e o ícone para iOS.
// Uso: npm run imagens
import './gerar-ilustracao.mjs';
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { RAIO_KM } from '../src/config.ts';
const ler = (c) => readFileSync(new URL(`../${c}`, import.meta.url));
const saida = (c) => new URL(`../public/${c}`, import.meta.url).pathname.replace(/^\/([A-Z]:)/i, '$1');
const b = ler('node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-700-normal.woff');
const fonte = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
const texto = (t, x, y, tam, cor) => `<path fill="${cor}" d="${fonte.getPath(t, x, y, tam).toPathData(1)}"/>`;
const encaixar = (svg, x, y, w, h) => svg.toString().replace(/width="\d+" height="\d+"/, `x="${x}" y="${y}" width="${w}" height="${h}"`);
const logo = ler('src/assets/logo.svg'), consoles = ler('src/assets/consoles.svg');

const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<rect width="1200" height="630" fill="#07111f"/>
${encaixar(logo, 64, 56, 84, 84)}${texto('TATAME GAMES', 166, 116, 54, '#fff')}
${texto('Compra, venda', 64, 270, 104, '#fff')}${texto('e troca', 64, 368, 104, '#ffc933')}
${texto('Consoles e jogos usados', 64, 446, 46, '#5fe0ff')}
${texto(`São Paulo e até ${RAIO_KM} km, entrega em mãos`, 64, 502, 34, '#c4d6e6')}
<rect y="606" width="1080" height="24" fill="#ffc933"/><rect x="1080" y="606" width="120" height="24" fill="#000"/>
${encaixar(consoles, 610, 100, 550, 421)}</svg>`;
await sharp(Buffer.from(og)).png({ palette: true, quality: 90, effort: 10 }).toFile(saida('og.png'));
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#07111f' } })
  .composite([{ input: await sharp(logo, { density: 300 }).resize(140).png().toBuffer() }])
  .png({ palette: true }).toFile(saida('apple-touch-icon.png'));
