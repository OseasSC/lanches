import { neon } from "@neondatabase/serverless";
import { connection } from "next/server";

export const TZ = "America/Sao_Paulo";

export type Pedido = {
  id: number;
  turno: number;
  quantidade: number;
  setor: string;
  email_lider: string;
  nome_lider: string;
  criado_em: string;
  dia: string;
};

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL não configurada");
  }
  return neon(url);
}

export async function listarPedidosPorDia(dia?: string): Promise<Pedido[]> {
  await connection();
  const sql = getSql();
  if (dia) {
    return (await sql`
      SELECT *, to_char(criado_em AT TIME ZONE ${TZ}, 'YYYY-MM-DD') AS dia
      FROM pedidos
      WHERE (criado_em AT TIME ZONE ${TZ})::date = ${dia}::date
      ORDER BY criado_em DESC
    `) as Pedido[];
  }
  return (await sql`
    SELECT *, to_char(criado_em AT TIME ZONE ${TZ}, 'YYYY-MM-DD') AS dia
    FROM pedidos
    ORDER BY criado_em DESC
    LIMIT 1000
  `) as Pedido[];
}

export async function buscarPedidos(q: string): Promise<Pedido[]> {
  await connection();
  const sql = getSql();
  const termo = `%${q}%`;
  return (await sql`
    SELECT *, to_char(criado_em AT TIME ZONE ${TZ}, 'YYYY-MM-DD') AS dia
    FROM pedidos
    WHERE setor ILIKE ${termo} OR nome_lider ILIKE ${termo} OR email_lider ILIKE ${termo}
    ORDER BY criado_em DESC
    LIMIT 500
  `) as Pedido[];
}
