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
    <main>
      <h1>Detalhes do lançamento</h1>
      <p>ID recebido: {id}</p>
    </main>
  );
}
