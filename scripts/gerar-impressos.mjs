// Gera os arquivos para gráfica (adesivos e sacolas) em marca/impressos.
// PDF: vetorial, CMYK, tamanho real, com sangria. PNG: só para visualizar.
// Uso: npm run impressos
import { createWriteStream, mkdirSync } from 'node:fs';
import { finished } from 'node:stream/promises';
import PDFDocument from 'pdfkit';
import svgParaPdf from 'svg-to-pdfkit';
import QRCode from 'qrcode';
import sharp from 'sharp';
import { TELEFONE_VISIVEL, WHATSAPP } from '../src/config.ts';
import { DOMINIO, caminho, centro, encaixar, iconeZap, largura, ler, texto } from './comum.mjs';

const NOITE = '#07111f', AMARELO = '#ffc933', CIANO = '#5fe0ff', BRANCO = '#ffffff';
// Conversão fixa para CMYK, para a cor não depender do programa da gráfica
const CMYK = {
  '0,0,0': [0, 0, 0, 100], // preto padrão do SVG
  '7,17,31': [100, 85, 45, 60], '12,33,56': [100, 80, 40, 40], '95,224,255': [55, 0, 0, 0],
  '70,240,140': [60, 0, 65, 0], '255,201,51': [0, 20, 90, 0], '255,255,255': [0, 0, 0, 0],
};
const logo = ler('src/assets/logo.svg'), logo1 = ler('src/assets/logo-1-cor.svg');
const pasta = 'marca/impressos';
mkdirSync(caminho(pasta), { recursive: true });

// Desenhos em décimos de milímetro (10 unidades = 1 mm)
const qr = (x, y, lado, cor) => {
  const { size, data } = QRCode.create(`https://wa.me/${WHATSAPP}`, { errorCorrectionLevel: 'M' }).modules;
  const m = lado / size;
  let d = '';
  // Junta módulos vizinhos da mesma linha para não haver frestas na impressão
  for (let l = 0; l < size; l++) for (let c = 0; c < size; c++) {
    if (!data[l * size + c]) continue;
    let n = 1;
    while (c + n < size && data[l * size + c + n]) n++;
    d += `M${(x + c * m).toFixed(2)} ${(y + l * m).toFixed(2)}h${(n * m).toFixed(2)}v${(m + 0.05).toFixed(2)}h-${(n * m).toFixed(2)}z`;
    c += n - 1;
  }
  return `<path d="${d}" fill="${cor}"/>`;
};
const placaQr = (x, y, lado) => {
  const margem = lado * 0.13;
  return `<rect x="${x - margem}" y="${y - margem}" width="${lado + 2 * margem}" height="${lado + 2 * margem}" fill="${BRANCO}"/>` + qr(x, y, lado, NOITE);
};
const zap = (cx, y, tam, cor) => {
  const icone = tam * 0.95, folga = tam * 0.25;
  const x = cx - (icone + folga + largura(TELEFONE_VISIVEL, tam)) / 2;
  return `<path d="${iconeZap}" fill="${cor}" transform="translate(${x} ${y - tam * 0.82}) scale(${icone / 24})"/>` + texto(TELEFONE_VISIVEL, x + icone + folga, y, tam, cor);
};
// Faixa amarela com a ponta escura e três graus
const faixa = (y, w, h, xPonta, wPonta) =>
  `<rect y="${y}" width="${w}" height="${h}" fill="${AMARELO}"/><rect x="${xPonta}" y="${y}" width="${wPonta}" height="${h}" fill="${NOITE}"/>` +
  [0.24, 0.45, 0.66].map((f) => `<rect x="${xPonta + wPonta * f}" y="${y}" width="${wPonta * 0.1}" height="${h}" fill="${BRANCO}"/>`).join('');
const LEMA = 'VENDA  •  TROCA  •  COMPRA';

const S = 30; // sangria de 3 mm
const pecas = [
  {
    nome: 'adesivo-redondo-8cm', w: 860, h: 860, sangria: S, faca: true,
    corte: `<circle cx="430" cy="430" r="400"/>`,
    arte: `<rect width="860" height="860" fill="${NOITE}"/>${encaixar(logo, 315, 82, 230, 230)}
      ${centro('TATAME GAMES', 430, 418, 122, BRANCO)}${centro(LEMA, 430, 484, 52, AMARELO)}
      <rect y="530" width="860" height="112" fill="${AMARELO}"/>${zap(430, 610, 70, NOITE)}
      ${centro(DOMINIO, 430, 704, 58, BRANCO)}${centro('Consoles e jogos seminovos', 430, 756, 36, CIANO)}`,
  },
  {
    nome: 'adesivo-retangular-10x6cm', w: 1060, h: 660, sangria: S,
    corte: `<rect x="30" y="30" width="1000" height="600"/>`,
    arte: `<rect width="1060" height="660" fill="${NOITE}"/>${encaixar(logo, 85, 72, 150, 150)}
      ${texto('Consoles e jogos', 262, 140, 54, CIANO)}${texto('seminovos', 262, 194, 54, CIANO)}
      ${texto('TATAME GAMES', 85, 350, 104, BRANCO)}${texto(LEMA, 87, 424, 53, AMARELO)}
      ${placaQr(752, 128, 216)}${centro('Chame no WhatsApp', 860, 424, 34, BRANCO)}
      ${faixa(468, 1060, 192, 800, 130)}${zap(415, 540, 68, NOITE)}${centro(DOMINIO, 415, 598, 54, NOITE)}`,
  },
  {
    nome: 'sacola-colorida-24x32cm', w: 2460, h: 3260, sangria: S,
    corte: `<rect x="30" y="30" width="2400" height="3200"/>`,
    arte: `<rect width="2460" height="3260" fill="${NOITE}"/>${encaixar(logo, 805, 330, 850, 850)}
      ${centro('TATAME GAMES', 1230, 1470, 350, BRANCO)}${centro(LEMA, 1230, 1650, 148, AMARELO)}
      ${centro('Consoles e jogos seminovos', 1230, 1810, 116, CIANO)}
      ${placaQr(970, 1990, 520)}
      ${faixa(2690, 2460, 270, 2000, 250)}${zap(1000, 2875, 150, NOITE)}${centro(DOMINIO, 1230, 3112, 140, BRANCO)}`,
  },
  {
    nome: 'sacola-1-cor-20x26cm', w: 2000, h: 2600, sangria: 0, umaCor: true,
    corte: '',
    arte: `${encaixar(logo1, 610, 0, 780, 780)}
      ${centro('TATAME GAMES', 1000, 1040, 330, NOITE)}${centro(LEMA, 1000, 1210, 140, NOITE)}
      ${centro('Consoles e jogos seminovos', 1000, 1360, 108, NOITE)}
      ${qr(730, 1480, 540, NOITE)}
      ${zap(1000, 2220, 160, NOITE)}${centro(DOMINIO, 1000, 2385, 140, NOITE)}${centro('Conectando você aos melhores consoles', 1000, 2535, 88, NOITE)}`,
  },
];

const PT = 72 / 254; // décimos de mm para pontos
for (const { nome, w, h, sangria, corte, arte, umaCor, faca } of pecas) {
  const svg = (dentro, [lw, lh]) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${lw}" height="${lh}">${dentro}</svg>`;
  const tamanho = [w * PT, h * PT];
  const gerarPdf = async (sufixo, conteudo, cor) => {
    const pdf = new PDFDocument({ size: tamanho, margin: 0, info: { Title: `Tatame Games: ${nome}${sufixo}` } });
    const arquivo = pdf.pipe(createWriteStream(caminho(`${pasta}/${nome}${sufixo}.pdf`)));
    const s = sangria * PT;
    pdf.page.dictionary.data.TrimBox = [s, s, tamanho[0] - s, tamanho[1] - s];
    pdf.page.dictionary.data.BleedBox = [0, 0, ...tamanho];
    svgParaPdf(pdf, svg(conteudo, tamanho), 0, 0, { assumePt: true, colorCallback: (c) => c && [cor(c[0]), c[1]] });
    pdf.end();
    await finished(arquivo);
  };
  await gerarPdf('', arte, (rgb) => {
    if (umaCor) return [0, 0, 0, 100];
    const cmyk = CMYK[rgb.join(',')];
    if (!cmyk) throw new Error(`Cor sem CMYK definido: ${rgb}`);
    return cmyk;
  });
  // Linha de corte (faca) em arquivo próprio. Só para formatos que não são retangulares:
  // nos retangulares, a medida de corte (TrimBox) já basta.
  if (faca) await gerarPdf('-linha-de-corte', `<g fill="none" stroke="#ff00ff" stroke-width="2">${corte}</g>`, () => [0, 100, 0, 0]);

  // PNG já cortado no tamanho final
  const recorte = corte ? `<defs><clipPath id="c">${corte}</clipPath></defs><g clip-path="url(#c)">${arte}</g>` : arte;
  const escala = 1400 / (Math.max(w, h) - 2 * sangria);
  const px = (n) => Math.round(n * escala);
  await sharp(Buffer.from(svg(recorte, [px(w), px(h)])))
    .extract({ left: px(sangria), top: px(sangria), width: px(w - 2 * sangria), height: px(h - 2 * sangria) })
    .png({ compressionLevel: 9 })
    .toFile(caminho(`${pasta}/${nome}.png`));
}
