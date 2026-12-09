"use client";

import { Titulo } from "../components/titulos";
import { BotaoDeFiltro, Botao } from "../components/botao";

import { useState, useRef } from "react";
import { ListaLancamentos, LancamentoProps } from "../components/lancamentos";

export default function Lancamentos() {
  const descricaoRef = useRef<HTMLInputElement>(null);
  const [descricao, setDescricao] = useState("");
  const [filtro, setFiltro] = useState<"todos" | "receita" | "despesa">(
    "todos",
  );

  const [lancamentos, setLancamentos] = useState<
    (LancamentoProps & { id: number })[]
  >([
    {
      id: 1,
      descricao: "Salário",
      valorEmCentavos: 300000,
      tipo: "receita",
    },
    {
      id: 2,
      descricao: "Mercado",
      valorEmCentavos: 25000,
      tipo: "despesa",
    },
    {
      id: 3,
      descricao: "Internet",
      valorEmCentavos: 12000,
      tipo: "despesa",
    },
  ]);

  const lancamentosFiltrados = lancamentos.filter((lancamento) => {
    return filtro === "todos" || lancamento.tipo === filtro;
  });

  const totalFiltradoEmCentavos = lancamentosFiltrados.reduce(
    (total, lancamento) => total + lancamento.valorEmCentavos,
    0,
  );

  const totalFormatado = (totalFiltradoEmCentavos / 100).toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL",
    },
  );

  function adicionarLancamento() {
    const descricaoLimpa = descricao.trim();
    if (!descricaoLimpa) {
      return;
    }
    const novoLancamento = {
      id: Date.now(),
      descricao: descricaoLimpa,
      valorEmCentavos: 5000,
      tipo: "despesa" as const,
    };

    setLancamentos((anteriores) => [...anteriores, novoLancamento]);
    setDescricao("");
    descricaoRef.current?.focus();
  }

  function deletarLancamento(id: number) {
    console.log("Lancamento deletado: " + id);
    const novaLista = lancamentos.filter((lancamento) => {
      return lancamento.id !== id;
    });
    setLancamentos(novaLista);
  }

  return (
    <div className="space-y-6">
      <Titulo name={"Gestão Financeira Pessoal"} />
      <h2>Meus lançamentos</h2>

      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(evento) => {
          evento.preventDefault();
          adicionarLancamento();
        }}
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="descricao">Descrição do lançamento</label>
          <input
            ref={descricaoRef}
            id="descricao"
            type="text"
            value={descricao}
            onChange={(evento) => setDescricao(evento.target.value)}
            className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          />
        </div>
        <Botao tipo="submit">Adicionar exemplo</Botao>
        <button type="submit">Adicionar exemplo</button>
      </form>

      <div className="flex flex-wrap gap-3">
        <BotaoDeFiltro
          tipo="button"
          ativo={filtro === "todos"}
          onClick={() => setFiltro("todos")}
        >
          Todos
        </BotaoDeFiltro>
        <BotaoDeFiltro
          tipo="button"
          ativo={filtro === "receita"}
          onClick={() => setFiltro("receita")}
        >
          Receita
        </BotaoDeFiltro>
        <BotaoDeFiltro
          tipo="button"
          ativo={filtro === "despesa"}
          onClick={() => setFiltro("despesa")}
        >
          Despesas
        </BotaoDeFiltro>
      </div>

      <p>Total dos lançamentos exibidos: {totalFormatado}</p>

      <ListaLancamentos
        lancamentos={lancamentosFiltrados}
        deletarLancamento={deletarLancamento}
      />
    </div>
  );
}
