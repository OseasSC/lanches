import Link from "next/link";
import { Suspense } from "react";
import { listarPedidosPorDia, type Pedido } from "@/lib/db";
import { Carregando, TabelaPedidos } from "@/components/tabela-pedidos";
import { ResumoTurnos } from "@/components/resumo-turnos";

const diaFmt = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "UTC",
  weekday: "long",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export default function ListaPage(props: PageProps<"/lista">) {
  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold">Lista de pedidos</h1>
      <p className="mb-6 text-slate-600">Pedidos agrupados por dia.</p>
      <Suspense fallback={<Carregando />}>
        <Conteudo searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function Conteudo({
  searchParams,
}: {
  searchParams: PageProps<"/lista">["searchParams"];
}) {
  const { dia } = await searchParams;
  const diaFiltro =
    typeof dia === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dia) ? dia : "";
  const pedidos = await listarPedidosPorDia(diaFiltro || undefined);

  const grupos = new Map<string, Pedido[]>();
  for (const p of pedidos) {
    const lista = grupos.get(p.dia) ?? [];
    lista.push(p);
    grupos.set(p.dia, lista);
  }

  return (
    <>
      <form className="mb-6 flex flex-wrap items-end gap-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Filtrar por dia</span>
          <input
            type="date"
            name="dia"
            defaultValue={diaFiltro}
            className="rounded-md border border-slate-300 bg-white px-3 py-2"
          />
        </label>
        <button className="rounded-md bg-orange-600 px-4 py-2 font-medium text-white hover:bg-orange-700">
          Filtrar
        </button>
        {diaFiltro && (
          <Link href="/lista" className="px-2 py-2 text-sm text-slate-600 underline">
            Ver todos
          </Link>
        )}
      </form>

      {grupos.size === 0 ? (
        <p className="text-slate-500">Nenhum pedido encontrado.</p>
      ) : (
        <ResumoTurnos
          pedidos={pedidos}
          titulo={
            diaFiltro
              ? `Total por turno em ${diaFmt.format(new Date(`${diaFiltro}T00:00:00Z`))}`
              : "Total por turno (todos os dias)"
          }
        />
      )}

      <div className="space-y-8">
        {[...grupos].map(([diaGrupo, itens]) => {
          const porTurno = [1, 2, 3].map((t) =>
            itens
              .filter((p) => p.turno === t)
              .reduce((soma, p) => soma + p.quantidade, 0),
          );
          const total = porTurno.reduce((a, b) => a + b, 0);
          return (
            <section key={diaGrupo}>
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-semibold capitalize">
                  {diaFmt.format(new Date(`${diaGrupo}T00:00:00Z`))}
                </h2>
                <div className="flex flex-wrap gap-2 text-sm">
                  {porTurno.map((qtd, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-slate-100 px-3 py-1 text-slate-700"
                    >
                      {i + 1}º turno: <strong>{qtd}</strong>
                    </span>
                  ))}
                  <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                    Total: <strong>{total}</strong>
                  </span>
                </div>
              </div>
              <TabelaPedidos pedidos={itens} />
            </section>
          );
        })}
      </div>
    </>
  );
}
