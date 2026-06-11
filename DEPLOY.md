# Deploy na Vercel — Clínica Flow

Guia passo a passo para publicar o projeto online.

## Pré-requisitos

- Conta no [GitHub](https://github.com)
- Conta na [Vercel](https://vercel.com) (pode entrar com a mesma conta do GitHub)
- [Node.js 20+](https://nodejs.org/) instalado (para testar localmente)
- [Git](https://git-scm.com/) instalado

## 1. Testar o build localmente

Antes de subir, confirme que o projeto compila:

```bash
cd projeto-clinica-flow
npm install
npm run build
```

Se aparecer `✓ Compiled successfully`, está pronto para deploy.

Para ver no navegador:

```bash
npm run dev
```

Acesse http://localhost:3000

---

## 2. Criar repositório no GitHub

1. Acesse https://github.com/new
2. Nome sugerido: `clinica-flow` ou `projeto-clinica-flow`
3. Deixe **público** ou **privado** (a Vercel funciona com os dois)
4. **Não** marque “Add README” (o projeto já tem um)
5. Clique em **Create repository**

---

## 3. Enviar o código para o GitHub

No terminal, dentro da pasta do projeto:

```bash
cd projeto-clinica-flow

git init
git add .
git commit -m "feat: landing page Clínica Flow pronta para deploy"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/clinica-flow.git
git push -u origin main
```

Substitua `SEU_USUARIO/clinica-flow` pela URL do repositório que você criou.

---

## 4. Deploy na Vercel (recomendado — via GitHub)

1. Acesse https://vercel.com e faça login
2. Clique em **Add New…** → **Project**
3. Em **Import Git Repository**, escolha o repositório `clinica-flow`
4. A Vercel detecta **Next.js** automaticamente. Confira:

   | Campo            | Valor              |
   |------------------|--------------------|
   | Framework        | Next.js            |
   | Root Directory   | `./`               |
   | Build Command    | `npm run build`    |
   | Output Directory | *(deixe padrão)*   |
   | Install Command  | `npm install`      |

5. **Não precisa** de variáveis de ambiente (`.env`) neste projeto
6. Clique em **Deploy**
7. Aguarde 1–3 minutos. Ao final, você recebe uma URL como:

   `https://clinica-flow-xxxxx.vercel.app`

Cada `git push` na branch `main` gera um deploy automático.

---

## 5. Deploy alternativo — CLI (sem GitHub)

Se quiser subir direto do computador:

```bash
npm install -g vercel
cd projeto-clinica-flow
vercel login
vercel
```

Na primeira vez, responda às perguntas:

- **Set up and deploy?** → Yes
- **Which scope?** → sua conta
- **Link to existing project?** → No
- **Project name?** → clinica-flow
- **Directory?** → `./`

Para publicar em produção:

```bash
vercel --prod
```

---

## 6. Domínio personalizado (opcional)

1. No painel da Vercel, abra o projeto
2. Vá em **Settings** → **Domains**
3. Adicione seu domínio (ex: `clinicaflow.seudominio.com.br`)
4. Siga as instruções de DNS que a Vercel mostrar

---

## O que funciona na Vercel

| Recurso              | Status |
|----------------------|--------|
| Landing page completa  | ✅     |
| Animações / gráficos  | ✅     |
| Exportar PDF (botão)  | ✅     |
| Visões ampliadas      | ✅     |
| Script Python (`npm run pdf`) | ❌ só local |

O PDF pelo botão **Exportar PDF** roda no navegador do visitante — funciona normalmente em produção.

---

## Problemas comuns

**Build falhou na Vercel**

- Rode `npm run build` localmente e corrija os erros antes de dar push
- Confirme Node 20+ no projeto (`engines` no `package.json`)

**Página em branco**

- Verifique o log de build em **Deployments** → clique no deploy → **Building**

**Quero atualizar o site**

```bash
git add .
git commit -m "sua alteração"
git push
```

A Vercel faz redeploy sozinha.

---

## Resumo rápido

```
npm run build          → testa local
git init + push        → sobe pro GitHub
vercel.com → Import   → deploy automático
```

Pronto — seu portfólio fica no ar com HTTPS e CDN global.
