import "dotenv/config";
import { prisma } from "../app/lib/prisma";

async function main() {
  const usuario = await prisma.usuarios.upsert({
    where: {
      email: "teste@exemplo.com",
    },
    update: {},
    create: {
      email: "teste@exemplo.com",
    },
  });

  // A combinação de usuário, tipo e nome é única no banco.
  const salario = await prisma.categorias.upsert({
    where: { usuario_id_tipo_nome: { usuario_id: usuario.id, tipo: "Receita", nome: "Salário" } },
    update: {},
    create: { usuario_id: usuario.id, tipo: "Receita", nome: "Salário" },
  });
  const alimentacao = await prisma.categorias.upsert({
    where: { usuario_id_tipo_nome: { usuario_id: usuario.id, tipo: "Despesa", nome: "Alimentação" } },
    update: {},
    create: { usuario_id: usuario.id, tipo: "Despesa", nome: "Alimentação" },
  });

  // As datas são civis; meia-noite UTC preserva o dia ao gravar em DATE.
  const exemplos = [
    { descricao: "Salário fictício", valor_em_centavos: BigInt(300000), data: new Date("2026-01-05T00:00:00Z"), categoria_id: salario.id },
    { descricao: "Mercado fictício", valor_em_centavos: BigInt(25000), data: new Date("2026-01-10T00:00:00Z"), categoria_id: alimentacao.id },
  ];
  for (const exemplo of exemplos) {
    // Sem chave única, procuramos um exemplo idêntico antes de criar.
    const dados = { ...exemplo, usuario_id: usuario.id };
    const existente = await prisma.lancamentos.findFirst({ where: dados });
    if (!existente) await prisma.lancamentos.create({ data: dados });
  }

  const metaDados = { nome: "Reserva fictícia", valor_alvo_em_centavos: BigInt(100000), usuario_id: usuario.id };
  let meta = await prisma.metas.findFirst({ where: metaDados });
  if (!meta) meta = await prisma.metas.create({ data: metaDados });

  const aporteDados = { meta_id: meta.id, valor_em_centavos: BigInt(20000), data: new Date("2026-01-15T00:00:00Z") };
  const aporte = await prisma.aportes.findFirst({ where: aporteDados });
  if (!aporte) await prisma.aportes.create({ data: aporteDados });

  console.log("Seed concluído para:", usuario.email);
}

main()
  .catch((erro) => {
    console.error("Erro ao executar o seed:", erro);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
