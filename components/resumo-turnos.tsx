import type { Pedido } from "@/lib/db";

export function ResumoTurnos({
  pedidos,
  titulo,
}: {
  pedidos: Pedido[];
  titulo: string;
}) {
  const turnos = [1, 2, 3].map((turno) => {
    const doTurno = pedidos.filter((p) => p.turno === turno);
    return {
      turno,
      pedidos: doTurno.length,
      lanches: doTurno.reduce((soma, p) => soma + p.quantidade, 0),
    };
  });
  const totalLanches = turnos.reduce((soma, t) => soma + t.lanches, 0);

  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-medium text-slate-600">{titulo}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {turnos.map((t) => (
          <div
            key={t.turno}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <p className="text-sm text-slate-600">{t.turno}º turno</p>
            <p className="text-3xl font-bold">{t.lanches}</p>
            <p className="text-xs text-slate-500">
              lanches em {t.pedidos} pedido(s)
            </p>
          </div>
        ))}
        <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
          <p className="text-sm text-orange-700">Total</p>
          <p className="text-3xl font-bold text-orange-700">{totalLanches}</p>
          <p className="text-xs text-orange-700/80">
            lanches em {pedidos.length} pedido(s)
          </p>
        </div>
      </div>
    </section>
  );
}
