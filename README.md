# Portfólio — Daniel Coelho Lichotti

Portfólio pessoal feito com React + TypeScript + Vite, sem bibliotecas de animação (CSS + Canvas).

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

Todo o conteúdo (textos, stack, projetos, trajetória) fica em `src/data.ts`.
Coloque o currículo em `public/cv.pdf`.

## Deploy (Docker + Caddy)

A VPS já tem um Caddy nas portas 80/443, que faz o reverse proxy e o SSL. O container só expõe o site em `127.0.0.1:8080`.

```bash
docker compose up -d --build
```

No Caddyfile:

```
dlichotti.cloud, www.dlichotti.cloud {
    reverse_proxy 127.0.0.1:8080
}
```

Para atualizar: envie o código novo e rode `docker compose up -d --build`.
