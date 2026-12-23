// Gera a ilustração, a imagem de partilha (WhatsApp/Facebook/Instagram), o ícone para iOS
// e a arte quadrada para as redes sociais (marca/arte-instagram.png).
// Uso: npm run imagens
import './gerar-ilustracao.mjs';
import { readFileSync } from 'node:fs';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { RAIO_KM, TELEFONE_VISIVEL } from '../src/config.ts';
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
${texto('Consoles e jogos seminovos', 64, 446, 46, '#5fe0ff')}
${texto(`São Paulo e até ${RAIO_KM} km, entrega em mãos`, 64, 502, 34, '#c4d6e6')}
<rect y="606" width="1080" height="24" fill="#ffc933"/><rect x="1080" y="606" width="120" height="24" fill="#000"/>
${encaixar(consoles, 610, 100, 550, 421)}</svg>`;
await sharp(Buffer.from(og)).png({ palette: true, quality: 90, effort: 10 }).toFile(saida('og.png'));
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#07111f' } })
  .composite([{ input: await sharp(logo, { density: 300 }).resize(140).png().toBuffer() }])
  .png({ palette: true }).toFile(saida('apple-touch-icon.png'));

// Arte quadrada para Instagram e Facebook
const centro = (t, x, y, tam, cor) => texto(t, x - fonte.getAdvanceWidth(t, tam) / 2, y, tam, cor);
const zap = ler('src/components/IconeWhatsApp.astro').toString().match(/ d="([^"]+)"/)[1];
const selo = (x, icone, l1, l2) =>
  `<g transform="translate(${x} 884)" fill="none" stroke="#ffc933" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${icone}</g>` +
  texto(l1, x + 78, 912, 33, '#fff') + texto(l2, x + 78, 947, 33, '#fff');
const contato = `WhatsApp ${TELEFONE_VISIVEL}`;
const larguraContato = fonte.getAdvanceWidth(contato, 50);
const xContato = (910 - larguraContato - 62) / 2;
const arte = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">
<defs>
<radialGradient id="luz" cx="540" cy="640" r="620" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#12486a"/><stop offset=".55" stop-color="#0a2138"/><stop offset="1" stop-color="#07111f"/></radialGradient>
<linearGradient id="metal" x1="0" y1="150" x2="0" y2="280" gradientUnits="userSpaceOnUse"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#8fe6ff"/></linearGradient>
</defs>
<rect width="1080" height="1080" fill="url(#luz)"/>
${encaixar(logo, 484, 28, 112, 112)}
${centro('TATAME GAMES', 540, 274, 172, 'url(#metal)')}
${centro('VENDA  •  TROCA  •  COMPRA', 540, 350, 70, '#ffc933')}
${centro('Consoles e jogos seminovos', 540, 406, 46, '#5fe0ff')}
${encaixar(consoles, 255, 420, 570, 436)}
${selo(84, '<path d="M6 10h52v36H30L16 58V46H6z"/><path d="M19 28h26"/>', 'Negociação', 'direta')}
${selo(428, '<path d="M20 14h24c8 0 12 5 13 12l3 14c1 8-7 10-11 5l-6-7H21l-6 7c-4 5-12 3-11-5l3-14c1-7 5-12 13-12z"/><path d="M21 21v10M16 26h10M44 26h.1"/>', 'Atendimento', 'especializado')}
${selo(804, '<path d="M32 60C18 44 11 35 11 25a21 21 0 0 1 42 0c0 10-7 19-21 35z"/><circle cx="32" cy="25" r="7"/>', 'Entrega', 'em mãos')}
<rect y="984" width="1080" height="96" fill="#ffc933"/><rect x="910" y="984" width="120" height="96" fill="#07111f"/>
<path d="M945 984v96M970 984v96M995 984v96" stroke="#fff" stroke-width="8"/>
<path d="${zap}" fill="#07111f" transform="translate(${xContato} 1008) scale(2)"/>${texto(contato, xContato + 62, 1049, 50, '#07111f')}</svg>`;
await sharp(Buffer.from(arte)).png({ compressionLevel: 9 }).toFile(saida('../marca/arte-instagram.png'));
