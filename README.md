# Tatame Games

Site de divulgação em Astro: uma página estática, em português do Brasil.

- `npm install` e `npm run build`: gera o site em `dist/`
- `npm run imagens`: refaz a ilustração, a imagem de partilha e o ícone iOS

## Alterar dados

Telefone, email, redes sociais e produtos ficam em `src/config.ts`.

## Ativar o formulário

Crie uma chave gratuita em https://web3forms.com com o email que vai receber as mensagens
e cole em `WEB3FORMS_KEY`, em `src/config.ts`. Sem a chave, o formulário abre o app de email do visitante.

## Publicar no Cloudflare Pages

Ligue o repositório, com o comando `npm run build` e a pasta `dist`, e associe o domínio `tatamegames.com.br`.
