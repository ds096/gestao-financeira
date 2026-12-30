import "dotenv/config";
import { prisma } from "../app/lib/prisma";
import { criarCategoria } from "../features/categorias/criar-categoria";

async function main() {
  const usuario = await prisma.usuarios.findUnique({
    where: { email: "teste@exemplo.com" },
  });

  if (!usuario) {
    console.log("Usuário fictício não encontrado. Execute o seed primeiro.");
    return;
  }

  const exemplos = [
    { nome: "   ", tipo: "Despesa" },
    { nome: "Mercado de teste", tipo: "Investimento" },
    { nome: "  Categoria de teste  ", tipo: "Despesa" },
  ];

  for (const exemplo of exemplos) {
    const resultado = await criarCategoria(
      exemplo.nome,
      exemplo.tipo,
      usuario.id,
    );

    if (resultado.sucesso) {
      console.log("Criada:", resultado.categoria);
    } else {
      console.log("Erro:", resultado.mensagem);
    }
  }
}

main()
  .catch((erro) => {
    console.error("Falha ao executar o teste:", erro);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
