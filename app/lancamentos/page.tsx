import { Titulo } from "../components/titulos";
import type { LancamentosComId } from "../components/lancamentos";
import AreaInterativaLancamentos from "./area-interativa";
import { Suspense } from "react";
import { BotãoTentarNovamente } from "../components/botao";

// API para carregar documentos
async function buscarLancamentos() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return [
    { id: 1, descricao: "Salário", valorEmCentavos: 300000, tipo: "receita" },
    { id: 2, descricao: "Mercado", valorEmCentavos: 25000, tipo: "despesa" },
    { id: 3, descricao: "Internet", valorEmCentavos: 12000, tipo: "despesa" },
  ] satisfies LancamentosComId[];
}

// Chama a API e retorna a Área Interativa

async function ConteudoLancamentos() {
  let lancamentosIniciais: LancamentosComId[];

  try {
    lancamentosIniciais = await buscarLancamentos();
  } catch {
    return (
      <div>
        <p>Não foi possível carregar os lançamentos.</p>;
        <BotãoTentarNovamente tipo="button" onClick={() => buscarLancamentos}>
          Tentar novamente
        </BotãoTentarNovamente>
      </div>
    );
  }

  return (
    <AreaInterativaLancamentos lancamentosIniciais={lancamentosIniciais} />
  );
}

export default function PaginaLancamentos() {
  return (
    <div className="space-y-6">
      <Titulo name="Gestão Financeira Pessoal" />

      <Suspense fallback={<p>Carregando lançamentos...</p>}>
        <ConteudoLancamentos />
      </Suspense>
    </div>
  );
}
