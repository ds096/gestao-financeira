import { Titulo } from "../../components/titulos";

export default function LancamentoNaoEncontrado() {
  return (
    <div>
      <Titulo name={"Lançamento não encontrado"} />
      <p>Não foi possível encontrar o lançamento solicitado.</p>
    </div>
  );
}
