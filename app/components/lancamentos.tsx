import Link from "next/link";

export type Lancamento = {
  descricao: string;
  valorEmCentavos: number;
  tipo: "receita" | "despesa";
};

export type LancamentosComId = Lancamento & { id: number };

export type ListaLancamentosProps = {
  lancamentos: LancamentosComId[];
  deletarLancamento(id: number): void;
};

export function ItemLancamento({ descricao, valorEmCentavos, tipo }: Lancamento) {
  const valorFormatado = (valorEmCentavos / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <h2>
      <strong>{descricao}</strong> — {tipo} — {valorFormatado}
    </h2>
  );
}

export function ListaLancamentos({
  lancamentos,
  deletarLancamento,
}: ListaLancamentosProps) {
  if (lancamentos.length === 0) {
    return (
      <p className="rounded-md border border-slate-200 p-4 text-slate-600">
        Nenhum lançamento encontrado para este filtro.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {lancamentos.map((lancamento) => (
        <li
          key={lancamento.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 p-4"
        >
          <ItemLancamento
            descricao={lancamento.descricao}
            valorEmCentavos={lancamento.valorEmCentavos}
            tipo={lancamento.tipo}
          />
          <Link href={`/lancamentos/${lancamento.id}`}>Ver detalhes</Link>

          <button
            onClick={() => deletarLancamento(lancamento.id)}
            aria-label={`Excluir lançamento ${lancamento.descricao}`}
            className="rounded-md border border-red-700 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}
