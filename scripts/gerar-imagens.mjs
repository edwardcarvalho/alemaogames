// Gera a ilustração, a imagem de partilha (WhatsApp/Facebook/Instagram), o ícone para iOS
// e a arte quadrada para as redes sociais (marca/arte-instagram.png).
// Uso: npm run imagens
import './gerar-ilustracao.mjs';
import sharp from 'sharp';
import { RAIO_KM, TELEFONE_VISIVEL } from '../src/config.ts';
import { DOMINIO, caminho, centro, encaixar, iconeZap, largura, ler, texto } from './comum.mjs';
const logo = ler('src/assets/logo.svg'), consoles = ler('src/assets/consoles.svg');

const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<rect width="1200" height="630" fill="#07111f"/>
${encaixar(logo, 64, 56, 84, 84)}${texto('TATAME GAMES', 166, 116, 54, '#fff')}
${texto('Compra, venda', 64, 270, 104, '#fff')}${texto('e troca', 64, 368, 104, '#ffc933')}
${texto('Consoles e jogos seminovos', 64, 446, 46, '#5fe0ff')}
${texto(`São Paulo e até ${RAIO_KM} km, entrega em mãos`, 64, 502, 34, '#c4d6e6')}
${texto(DOMINIO, 64, 562, 40, '#fff')}
<rect y="606" width="1080" height="24" fill="#ffc933"/><rect x="1080" y="606" width="120" height="24" fill="#000"/>
${encaixar(consoles, 610, 100, 550, 421)}</svg>`;
await sharp(Buffer.from(og)).png({ palette: true, quality: 90, effort: 10 }).toFile(caminho('public/og.png'));
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#07111f' } })
  .composite([{ input: await sharp(logo, { density: 300 }).resize(140).png().toBuffer() }])
  .png({ palette: true }).toFile(caminho('public/apple-touch-icon.png'));

// Arte quadrada para Instagram e Facebook
const selo = (x, icone, l1, l2) =>
  `<g transform="translate(${x} 884)" fill="none" stroke="#ffc933" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${icone}</g>` +
  texto(l1, x + 78, 912, 33, '#fff') + texto(l2, x + 78, 947, 33, '#fff');
const larguraTelefone = largura(TELEFONE_VISIVEL, 48);
const xContato = (910 - 60 - larguraTelefone - 56 - largura(DOMINIO, 48)) / 2;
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
<path d="${iconeZap}" fill="#07111f" transform="translate(${xContato} 1008) scale(2)"/>${texto(TELEFONE_VISIVEL, xContato + 60, 1049, 48, '#07111f')}${texto(DOMINIO, xContato + 116 + larguraTelefone, 1049, 48, '#07111f')}</svg>`;
await sharp(Buffer.from(arte)).png({ compressionLevel: 9 }).toFile(caminho('marca/arte-instagram.png'));

// Post do Instagram (4:5) que anuncia a mudança de nome
const pecasTatame = [0, 1, 2, 3, 4].flatMap((l) => [0, 1, 2, 3].map((c) => {
  const [x, y] = [c * 270, l * 270];
  return (l + c) % 2 ? `M${x} ${y}h270v270h-270zM${x + 135} ${y}v270` : `M${x} ${y}h270v270h-270zM${x} ${y + 135}h270`;
})).join('');
const mudanca = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1350" width="1080" height="1350">
<defs>
<radialGradient id="luz" cx="540" cy="520" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#12486a"/><stop offset=".55" stop-color="#0a2138"/><stop offset="1" stop-color="#07111f"/></radialGradient>
<linearGradient id="metal" x1="0" y1="735" x2="0" y2="865" gradientUnits="userSpaceOnUse"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#8fe6ff"/></linearGradient>
</defs>
<rect width="1080" height="1350" fill="url(#luz)"/>
<path d="${pecasTatame}" fill="none" stroke="#5fe0ff" stroke-width="3" opacity=".07"/>
${centro('Trocamos de faixa!', 540, 158, 124, '#ffc933')}
${centro('A Alemão Games agora é', 540, 252, 70, '#fff')}
${encaixar(logo, 320, 268, 440, 440)}
${centro('TATAME GAMES', 540, 860, 172, 'url(#metal)')}
${centro('Mudou o nome. O jeito de atender continua o mesmo.', 540, 942, 47, '#5fe0ff')}
${centro('VENDA  •  TROCA  •  COMPRA', 540, 1066, 70, '#ffc933')}
${centro('Consoles e jogos seminovos', 540, 1126, 46, '#fff')}
<rect y="1230" width="1080" height="120" fill="#ffc933"/><rect x="910" y="1230" width="120" height="120" fill="#07111f"/>
<path d="M945 1230v120M970 1230v120M995 1230v120" stroke="#fff" stroke-width="8"/>
<path d="${iconeZap}" fill="#07111f" transform="translate(${xContato} 1266) scale(2)"/>${texto(TELEFONE_VISIVEL, xContato + 60, 1307, 48, '#07111f')}${texto(DOMINIO, xContato + 116 + larguraTelefone, 1307, 48, '#07111f')}</svg>`;
await sharp(Buffer.from(mudanca)).png({ compressionLevel: 9 }).toFile(caminho('marca/post-novo-nome.png'));
