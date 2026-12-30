import { validarNomeCategoria, validarTipoCategoria } from "./validacao";
import { salvarCategoria } from "./categorias-repositorio";
import type { categorias } from "@/app/generated/prisma/client";

type ResultadoCriacao =
  | { sucesso: true; categoria: categorias }
  | { sucesso: false; mensagem: string };

export async function criarCategoria(
  nome: string,
  tipo: string,
  usuarioId: bigint,
): Promise<ResultadoCriacao> {
  if (!validarNomeCategoria(nome))
    return { sucesso: false, mensagem: "Nome inválido" };
  if (!validarTipoCategoria(tipo))
    return { sucesso: false, mensagem: "Tipo inválido" };

  const nomeNormalizado = nome.trim();

  try {
    const categoria = await salvarCategoria(nomeNormalizado, tipo, usuarioId);
    return { sucesso: true, categoria };
  } catch {
    return {
      sucesso: false,
      mensagem: "Não foi possível salvar a categoria. Tente novamente.",
    };
  }
}
