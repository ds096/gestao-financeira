import { Suspense } from "react";
import { prisma } from "@/app/lib/prisma";

async function QuantidadeCategorias() {
  const lancamentos = await prisma.lancamentos.findMany({
    include: {
      categorias: true,
    },
  });

  console.log("Lançamentos:", lancamentos);

  return <p>Consulta realizada. Confira o terminal do servidor.</p>;
}

export default function TesteBanco() {
  return (
    <main>
      <h1>Teste de conexão com o banco</h1>

      <Suspense fallback={<p>Consultando o banco...</p>}>
        <QuantidadeCategorias />
      </Suspense>
    </main>
  );
}
