import { Titulo } from "../../components/titulos";

import { notFound } from "next/navigation";

export default async function DetalhesLancamento({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const idsExistentes = ["1", "2", "3"];

  if (!idsExistentes.includes(id)) {
    notFound();
  }

  return (
    <div>
      <Titulo name={"Detalhes do lançamento"} />
      <p>ID recebido: {id}</p>
    </div>
  );
}
