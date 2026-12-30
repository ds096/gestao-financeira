export function validarTipoCategoria(
  tipo: string,
): tipo is "Receita" | "Despesa" {
  return tipo === "Receita" || tipo === "Despesa";
}

export function validarNomeCategoria(nome: string) {
  return nome.trim() !== "";
}
