# Pedidos de Lanche

Site para cadastrar pedidos de lanche por turno (1º, 2º, 3º), feito com Next.js, Tailwind e Postgres (Neon), hospedado na Vercel.

## Páginas

- **Home** (`/`): seleção do turno e formulário (quantidade de lanches, setor, email e nome do líder).
- **Histórico** (`/historico`): busca por setor, nome do líder ou email.
- **Lista** (`/lista`): todos os pedidos agrupados por dia, com total de lanches por turno. Aceita filtro de data (`/lista?dia=2026-12-16`).

Os dias são calculados no fuso `America/Sao_Paulo`.

## Deploy na Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório do GitHub e clique em **Deploy** (o primeiro deploy pode falhar nas páginas de dados até o banco existir, tudo bem).
2. No projeto da Vercel, abra **Storage** > **Create Database** > **Neon (Postgres)** e conecte ao projeto. Isso cria a variável `DATABASE_URL` automaticamente.
3. Abra o banco no painel do Neon (botão **Open in Neon**) > **SQL Editor**, cole o conteúdo de [`db/schema.sql`](db/schema.sql) e execute.
4. Na Vercel, vá em **Deployments** e faça **Redeploy** do último deploy.

## Rodar localmente

```bash
npm install
npx vercel link
npx vercel env pull .env.local
npm run dev
```

Ou crie um `.env.local` manualmente com:

```
DATABASE_URL=postgresql://usuario:senha@host/banco?sslmode=require
```

Depois acesse http://localhost:3000.

## Estrutura

- `app/page.tsx`, `components/formulario-pedido.tsx`: formulário da Home
- `app/actions.ts`: Server Action `criarPedido` (validação e INSERT)
- `app/lista/page.tsx`, `app/historico/page.tsx`: páginas de consulta
- `lib/db.ts`: conexão com o Neon e consultas
- `db/schema.sql`: criação da tabela `pedidos`
