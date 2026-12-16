import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const DOMINIO = "teste.local";

if (process.argv.includes("--limpar")) {
  const removidos = await sql.query(
    "DELETE FROM pedidos WHERE email_lider LIKE $1 RETURNING id",
    [`%@${DOMINIO}`],
  );
  console.log(`${removidos.length} pedidos de teste removidos.`);
  process.exit(0);
}

const total = Number(process.argv[2] ?? 50);
const setores = ["Produção", "Expedição", "Manutenção", "Qualidade", "Almoxarifado", "Logística"];
const lideres = ["Ana Souza", "Bruno Lima", "Carla Dias", "Diego Rocha", "Elisa Martins", "Fábio Costa"];
const aleatorio = (lista) => lista[Math.floor(Math.random() * lista.length)];

for (let i = 0; i < total; i++) {
  const nome = aleatorio(lideres);
  const email = `${nome.split(" ")[0].toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")}@${DOMINIO}`;
  const minutosAtras = Math.floor(Math.random() * 7 * 24 * 60);
  await sql.query(
    `INSERT INTO pedidos (turno, quantidade, setor, email_lider, nome_lider, criado_em)
     VALUES ($1, $2, $3, $4, $5, now() - make_interval(mins => $6))`,
    [1 + Math.floor(Math.random() * 3), 1 + Math.floor(Math.random() * 30), aleatorio(setores), email, nome, minutosAtras],
  );
}

console.log(`${total} pedidos de teste inseridos.`);
