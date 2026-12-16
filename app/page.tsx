import { FormularioPedido } from "@/components/formulario-pedido";

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-1 text-2xl font-bold">Pedido de lanche</h1>
      <p className="mb-6 text-slate-600">
        Selecione o turno e preencha os dados do pedido.
      </p>
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <FormularioPedido />
      </div>
    </div>
  );
}
