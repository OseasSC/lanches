import { TZ, type Pedido } from "@/lib/db";

const horaFmt = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TZ,
  hour: "2-digit",
  minute: "2-digit",
});

const dataHoraFmt = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TZ,
  dateStyle: "short",
  timeStyle: "short",
});

export function TabelaPedidos({
  pedidos,
  mostrarData = false,
}: {
  pedidos: Pedido[];
  mostrarData?: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-2 font-medium">
              {mostrarData ? "Data/Hora" : "Hora"}
            </th>
            <th className="px-4 py-2 font-medium">Turno</th>
            <th className="px-4 py-2 font-medium">Qtd.</th>
            <th className="px-4 py-2 font-medium">Setor</th>
            <th className="px-4 py-2 font-medium">Líder</th>
            <th className="px-4 py-2 font-medium">Email</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {pedidos.map((p) => (
            <tr key={p.id}>
              <td className="px-4 py-2 whitespace-nowrap">
                {(mostrarData ? dataHoraFmt : horaFmt).format(
                  new Date(p.criado_em),
                )}
              </td>
              <td className="px-4 py-2">{p.turno}º</td>
              <td className="px-4 py-2 font-semibold">{p.quantidade}</td>
              <td className="px-4 py-2">{p.setor}</td>
              <td className="px-4 py-2">{p.nome_lider}</td>
              <td className="px-4 py-2 text-slate-600">{p.email_lider}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Carregando() {
  return <p className="text-slate-500">Carregando pedidos...</p>;
}
