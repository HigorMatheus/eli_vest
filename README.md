# Gerador de Etiquetas — React + Tailwind

App para gerar PDFs de etiquetas 100×150mm (6 tiras de 100×25mm) a partir de texto exportado do WhatsApp.

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

Abre em `http://localhost:5173`.

## Build de produção

```bash
npm run build
```

Gera a pasta `dist/` com os arquivos estáticos prontos para publicar.

## Publicar

**Netlify Drop** (mais fácil): arrasta a pasta `dist/` em [netlify.com/drop](https://app.netlify.com/drop).

**Vercel**: `npm i -g vercel && vercel --prod` na raiz do projeto.

**GitHub Pages**: sobe o conteúdo de `dist/` no branch `gh-pages` e ativa o Pages nas configurações.

## Como usar

1. Cole o texto exportado do WhatsApp no formato:
   ```
   [27/04/2026, 15:24:26] Higor Matheus: macacão zara acetinado p
   ```
2. Clique em **Visualizar produtos** para conferir.
3. Clique em **Baixar PDF** — o arquivo vem com data/hora no nome.

## Stack

- React 18 + Vite
- TailwindCSS
- jsPDF (geração de PDF no navegador)
