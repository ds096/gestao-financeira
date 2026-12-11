import { Titulo } from "../components/titulos";
import AreaInterativa from "./area-interativa";

export default function Lancamentos() {
  const lancamentosIniciais = [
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
  ];
  return (
    <div className="space-y-6">
      <Titulo name="Gestão Financeira Pessoal" />
      <AreaInterativa lancamentosIniciais={lancamentosIniciais} />
    </div>
  );
}
