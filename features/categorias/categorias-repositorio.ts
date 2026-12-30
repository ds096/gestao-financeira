import { prisma } from "@/app/lib/prisma";

export async function salvarCategoria(
  nome: string,
  tipo: "Receita" | "Despesa",
  usuarioId: bigint,
) {
  return prisma.categorias.create({
    data: {
      nome: nome,
      tipo: tipo,
      usuario_id: usuarioId,
    },
  });
}
