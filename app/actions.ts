"use server";

import { revalidatePath } from "next/cache";
import { getSql } from "@/lib/db";

export type EstadoPedido = {
  ok: boolean;
  mensagem: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function criarPedido(
  _anterior: EstadoPedido,
  formData: FormData,
): Promise<EstadoPedido> {
  const turno = Number(formData.get("turno"));
  const quantidade = Number(formData.get("quantidade"));
  const setor = String(formData.get("setor") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const nome = String(formData.get("nome") ?? "").trim();

  if (![1, 2, 3].includes(turno)) {
    return { ok: false, mensagem: "Selecione o turno." };
  }
  if (!Number.isInteger(quantidade) || quantidade <= 0) {
    return { ok: false, mensagem: "Informe uma quantidade de lanches válida." };
  }
  if (!setor) {
    return { ok: false, mensagem: "Informe o setor." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, mensagem: "Informe um email válido." };
  }
  if (!nome) {
    return { ok: false, mensagem: "Informe o nome do líder." };
  }

  try {
    const sql = getSql();
    await sql`
      INSERT INTO pedidos (turno, quantidade, setor, email_lider, nome_lider)
      VALUES (${turno}, ${quantidade}, ${setor}, ${email}, ${nome})
    `;
  } catch (e) {
    console.error(e);
    return { ok: false, mensagem: "Erro ao salvar o pedido. Tente novamente." };
  }

  revalidatePath("/lista");
  revalidatePath("/historico");
  return { ok: true, mensagem: "Pedido cadastrado com sucesso!" };
}
