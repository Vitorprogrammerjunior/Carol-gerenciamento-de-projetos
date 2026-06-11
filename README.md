# Clínica Flow — Portfólio de Gerenciamento de Projetos

Landing page SPA que apresenta o gerenciamento completo de um projeto fictício de **digitalização e eliminação de papelada em clínicas médicas**, seguindo as boas práticas do PMBOK.

## Seções

- **Hero** — apresentação do projeto com estatísticas-chave
- **Project Charter** — identificação, objetivos, escopo, marcos, orçamento, riscos e equipe
- **EAP (WBS)** — estrutura analítica com 8 fases e 39 pacotes de trabalho em cards expansíveis de 3 níveis
- **PERT/CPM** — tabela de estimativas de três pontos e diagrama de rede interativo em SVG com caminho crítico
- **Curva S** — gráfico interativo PV × EV × AC com indicadores EVM (SPI, CPI, BAC, EAC)

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — animações e scroll reveal
- [Recharts](https://recharts.org/) — Curva S

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Exportar PDF

O PDF é gerado **programaticamente** (tabelas estruturadas), não por captura de tela.

### Pelo site (botão na navbar)

Usa `jspdf` + `jspdf-autotable` com os dados de `lib/data.ts`. Funciona no browser e na Vercel.

### Pelo Python (versão mais refinada para entrega)

```bash
pip install -r requirements.txt
npm run pdf
# ou: python scripts/generate_pdf.py
```

O arquivo sai em `output/HUB-2025-001-clinica-flow.pdf` com:

- Capa profissional
- Project Charter (identificação, objetivos, escopo, marcos, orçamento, riscos, equipe)
- EAP completa em tabela hierárquica
- PERT com ES, EF, LS, LF, FT, FL e caminho crítico
- Curva S / EVM com indicadores e valores mensais

Dados espelhados em `scripts/data.py` — ao alterar `lib/data.ts`, atualize também o Python.

## Deploy na Vercel

O projeto está configurado para deploy na Vercel (`vercel.json`, Node 20+).

**Guia completo:** veja [DEPLOY.md](./DEPLOY.md)

Resumo:

1. `npm run build` — testar localmente  
2. Subir o código para o GitHub (`git init`, `git push`)  
3. [vercel.com](https://vercel.com) → **Add Project** → importar o repositório → **Deploy**

Ou via CLI: `npx vercel --prod`
