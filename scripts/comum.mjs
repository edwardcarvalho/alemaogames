// Funções usadas pelos geradores de imagens
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import { SITE } from '../src/config.ts';

/** Endereço do site como aparece nas artes. */
export const DOMINIO = new URL(SITE).host;

export const caminho = (c) => fileURLToPath(new URL(`../${c}`, import.meta.url));
export const ler = (c) => readFileSync(caminho(c));
const b = ler('node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-700-normal.woff');
export const fonte = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));

/** Texto convertido em curvas: não depende de fontes instaladas. */
export const texto = (t, x, y, tam, cor) => `<path fill="${cor}" d="${fonte.getPath(t, x, y, tam).toPathData(1)}"/>`;
export const largura = (t, tam) => fonte.getAdvanceWidth(t, tam);
export const centro = (t, x, y, tam, cor) => texto(t, x - largura(t, tam) / 2, y, tam, cor);
export const encaixar = (svg, x, y, w, h) => svg.toString().replace(/width="\d+" height="\d+"/, `x="${x}" y="${y}" width="${w}" height="${h}"`);
export const iconeZap = ler('src/components/IconeWhatsApp.astro').toString().match(/ d="([^"]+)"/)[1];
