// ─────────────────────────────────────────────────────────────
// Dados da empresa. Altere aqui e o site inteiro é atualizado.
// ─────────────────────────────────────────────────────────────

/** WhatsApp com código do país e DDD, só números. */
export const WHATSAPP = '5511934708189';

/** Email mostrado no site. */
export const EMAIL = 'contato.tatamegames@gmail.com';

/**
 * Chave do Web3Forms, que entrega o formulário por email.
 * Crie em https://web3forms.com com o email que vai receber as mensagens.
 * A chave é pública por natureza, pode ficar no código.
 * Enquanto estiver vazia, o formulário abre o app de email do visitante.
 */
export const WEB3FORMS_KEY = '15a0c0a9-1c7d-4963-a8f6-1801b61f0761';

export const NOME = 'Tatame Games';
export const SITE = 'https://tatamegames.com.br';
export const RAIO_KM = 50;

/** Links completos das redes sociais. Vazio = não aparece no site. */
export const INSTAGRAM = '';
export const FACEBOOK = '';

/** Crédito no rodapé. Com link vazio, aparece só o nome. */
export const CREDITO = { nome: 'PrimeStudio', link: 'https://www.primestudio.pt/' };

export const PRODUTOS = [
  { marca: 'PlayStation', cor: 'ciano', itens: ['PlayStation 5', 'PlayStation 4', 'PlayStation 3', 'PlayStation 2', 'Jogos de PS5, PS4, PS3 e PS2'] },
  { marca: 'Xbox', cor: 'verde', itens: ['Xbox Series X e Series S', 'Xbox One', 'Xbox 360', 'Jogos de Xbox Series, One e 360'] },
];

// ── Valores derivados, não precisa mexer ─────────────────────
const [, ddd, parte1, parte2] = WHATSAPP.match(/^55(\d{2})(\d{4,5})(\d{4})$/) ?? [];
if (!ddd) throw new Error('WHATSAPP em src/config.ts deve ter o formato 55 + DDD + número, só dígitos.');

export const TELEFONE_VISIVEL = `(${ddd}) ${parte1}-${parte2}`;
export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
