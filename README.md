# Portfólio — Daniel Coelho Lichotti

Portfólio pessoal feito com React + TypeScript + Vite, sem bibliotecas de animação (CSS + Canvas).

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

Todo o conteúdo (textos, stack, projetos, trajetória) fica em `src/data.ts`.
Coloque o currículo em `public/cv.pdf`.

## Deploy (Docker + Nginx + SSL)

No servidor (com o DNS de `dlichotti.cloud` e `www` apontando para o IP dele e as portas 80/443 abertas):

```bash
docker compose up -d --build
```

- `portfolio`: build do Vite servido por Nginx
- `nginx-proxy`: reverse proxy nas portas 80/443
- `acme-companion`: emite e renova o certificado Let's Encrypt automaticamente

Para atualizar: envie o código novo e rode `docker compose up -d --build portfolio`.
