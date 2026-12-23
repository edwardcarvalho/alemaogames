# Tatame Games

Site de divulgação em Astro: uma página estática, em português do Brasil.

- `npm install` e `npm run build`: gera o site em `dist/`
- `npm run imagens`: refaz a ilustração, a imagem de partilha, o ícone iOS e a arte para redes sociais (`marca/arte-instagram.png`)
- `npm run impressos`: refaz os arquivos para gráfica em `marca/impressos` (adesivos e sacolas)

## Alterar dados

Telefone, email, redes sociais e produtos ficam em `src/config.ts`.

## Ativar o formulário

Crie uma chave gratuita em https://web3forms.com com o email que vai receber as mensagens.
A chave não fica no Git:

- No computador: copie `.env.example` para `.env` e cole a chave em `WEB3FORMS_KEY`.
- No Cloudflare: Worker → Settings → Build → Variables and secrets, com o mesmo nome.

Sem a chave, o build falha de propósito, para não publicar um formulário que não envia.
A chave continua visível no HTML do site publicado, porque é o navegador que envia o formulário.

## Publicar no Cloudflare Workers

Ligue o repositório, com o comando de build `npm run build` e o de publicação `npx wrangler deploy`.
A pasta publicada (`dist`) está definida em `wrangler.jsonc`. Depois, associe o domínio `tatamegames.com.br` ao Worker.
