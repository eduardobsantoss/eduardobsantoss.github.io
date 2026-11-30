# Buteco do Duardo

Portfólio do Eduardo Barbosa (front-end e UI/UX, Uberaba – MG), em formato de cardápio de boteco.
O brief completo está em [`BRIEF.md`](BRIEF.md).

## Rodar

```bash
npm install
npm run dev
```

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `src/content/pratos/*.md` | Um arquivo por prato (sistemas), com a ficha de "modo de preparo" |
| `src/data/lanches.json` | Sites sob encomenda |
| `src/data/porcoes.json` | Projetos pessoais e de bancada |
| `src/pages/index.astro` | O cardápio (frente e verso) |
| `src/pages/pratos/[slug].astro` | Página de cada prato |
| `src/components/Comanda.astro` | Comanda **sem lógica** (é o que aparece sem JavaScript) |
| `src/styles/global.css` | Paleta e estilos base |

## Pendente

- **Comanda:** a lógica é do Eduardo (ilha React). O markup atual é a base visual e o fallback sem JS.
- Textos em PT (os atuais são rascunho), versão EN, carimbo, textura, letreiro e "x" feitos à mão, foto, WhatsApp, folha de impressão.

## Prévia

A prévia roda em `https://eduardobsantoss.github.io/novo/`, gerada com:

```bash
BASE=/novo/ npm run build
```

e copiando `dist/` para a pasta `novo/` da branch `main`.
