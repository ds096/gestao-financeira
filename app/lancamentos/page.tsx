"use client";

import { useState, useRef } from "react";
import { ListaLancamentos, LancamentoProps } from "../components/lancamentos";
import Link from "next/link";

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
    <main>
      <h1>Gestão Financeira Pessoal</h1>
      <h2>Meus lançamentos</h2>

      <form
        onSubmit={(evento) => {
          evento.preventDefault();
          adicionarLancamento();
        }}
      >
        <label htmlFor="descricao">Descrição do lançamento</label>
        <input
          ref={descricaoRef}
          id="descricao"
          type="text"
          value={descricao}
          onChange={(evento) => setDescricao(evento.target.value)}
        />

        <button type="submit">Adicionar exemplo</button>
      </form>

      <div>
        <button type="button" onClick={() => setFiltro("todos")}>
          Todos
        </button>

        <button type="button" onClick={() => setFiltro("receita")}>
          Receitas
        </button>

        <button type="button" onClick={() => setFiltro("despesa")}>
          Despesas
        </button>
      </div>

      <p>Total dos lançamentos exibidos: {totalFormatado}</p>

      <ListaLancamentos
        lancamentos={lancamentosFiltrados}
        deletarLancamento={deletarLancamento}
      />
    </main>
  );
}
