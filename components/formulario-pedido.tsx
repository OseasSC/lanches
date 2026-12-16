"use client";

import { useActionState, useState } from "react";
import { criarPedido, type EstadoPedido } from "@/app/actions";

const estadoInicial: EstadoPedido = { ok: false, mensagem: "" };

const turnos = [
  { valor: 1, label: "1º Turno" },
  { valor: 2, label: "2º Turno" },
  { valor: 3, label: "3º Turno" },
];

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200";

export function FormularioPedido() {
  const [estado, formAction, pendente] = useActionState(
    criarPedido,
    estadoInicial,
  );
  const [turno, setTurno] = useState<number | null>(null);

  return (
    <form action={formAction} className="space-y-6">
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Turno</legend>
        <div className="grid grid-cols-3 gap-3">
          {turnos.map((t) => (
            <label
              key={t.valor}
              className={`cursor-pointer rounded-lg border-2 px-4 py-3 text-center font-semibold transition ${
                turno === t.valor
                  ? "border-orange-500 bg-orange-50 text-orange-700"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="turno"
                value={t.valor}
                required
                className="sr-only"
                checked={turno === t.valor}
                onChange={() => setTurno(t.valor)}
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">
            Quantidade de lanches
          </span>
          <input
            type="number"
            name="quantidade"
            min={1}
            step={1}
            required
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Setor</span>
          <input type="text" name="setor" required className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Email do líder</span>
          <input type="email" name="email" required className={inputClass} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Nome do líder</span>
          <input type="text" name="nome" required className={inputClass} />
        </label>
      </div>

      <button
        type="submit"
        disabled={pendente}
        className="w-full rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
      >
        {pendente ? "Cadastrando..." : "Cadastrar pedido de lanche"}
      </button>

      {estado.mensagem && (
        <p
          aria-live="polite"
          className={`rounded-md px-4 py-3 text-sm ${
            estado.ok
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
