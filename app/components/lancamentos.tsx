import Link from "next/link";

export type LancamentoProps = {
  descricao: string;
  valorEmCentavos: number;
  tipo: "receita" | "despesa";
};

export type ListaLancamentosProps = {
  lancamentos: (LancamentoProps & {
    id: number;
  })[];
  deletarLancamento(id: number): void;
};

export function Lancamento({
  descricao,
  valorEmCentavos,
  tipo,
}: LancamentoProps) {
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
    return <p>Nenhum lançamento encontrado.</p>;
  }

  return (
    <ul>
      {lancamentos.map((lancamento) => (
        <li key={lancamento.id}>
          <Lancamento
            descricao={lancamento.descricao}
            valorEmCentavos={lancamento.valorEmCentavos}
            tipo={lancamento.tipo}
          />
          <Link href={`/lancamentos/${lancamento.id}`}>Ver detalhes</Link>

          <button onClick={() => deletarLancamento(lancamento.id)}>
            Deletar lancamento
          </button>
        </li>
      ))}
    </ul>
  );
}
