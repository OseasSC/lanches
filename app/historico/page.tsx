import { Suspense } from "react";
import { buscarPedidos } from "@/lib/db";
import { Carregando, TabelaPedidos } from "@/components/tabela-pedidos";

export default function HistoricoPage(props: PageProps<"/historico">) {
  return (
    <div>
      <h1 className="mb-1 text-2xl font-bold">Histórico</h1>
      <p className="mb-6 text-slate-600">
        Busque pedidos por setor, nome do líder ou email.
      </p>
      <Suspense fallback={<Carregando />}>
        <Conteudo searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function Conteudo({
  searchParams,
}: {
  searchParams: PageProps<"/historico">["searchParams"];
}) {
  const { q } = await searchParams;
  const termo = typeof q === "string" ? q.trim() : "";
  const pedidos = await buscarPedidos(termo);
  const total = pedidos.reduce((soma, p) => soma + p.quantidade, 0);

  return (
    <>
      <form className="mb-6 flex gap-3">
        <input
          type="search"
          name="q"
          defaultValue={termo}
          placeholder="Setor, líder ou email"
          className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-2"
        />
        <button className="rounded-md bg-orange-600 px-4 py-2 font-medium text-white hover:bg-orange-700">
          Buscar
        </button>
      </form>

      {pedidos.length === 0 ? (
        <p className="text-slate-500">Nenhum pedido encontrado.</p>
      ) : (
        <>
          <p className="mb-3 text-sm text-slate-600">
            {pedidos.length} pedido(s), {total} lanche(s)
          </p>
          <TabelaPedidos pedidos={pedidos} mostrarData />
        </>
      )}
    </>
  );
}
