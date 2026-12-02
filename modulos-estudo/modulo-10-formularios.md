# Módulo 10 — Formulários e validação

## 1. Objetivo

Aplicar formulários acessíveis e validação com Zod aos campos definidos no planejamento, aproveitando os módulos 03, 05 e 09.

## 2. Conceitos fundamentais

Validação estrutural verifica formato e tipos; regras de negócio avaliam condições do domínio. Validação no cliente oferece resposta rápida, mas pode ser contornada. O servidor deve validar novamente. Zod interpreta dados de entrada e retorna dados tipados ou erros.

## 3. Arquitetura e responsabilidades

Formulário coleta dados; schema valida formato; serviço verifica regras, como categoria permitida; persistência grava. Mensagens por campo ajudam a corrigir problemas sem expor detalhes internos.

## 4. Decisões técnicas e trade-offs

Inputs controlados são úteis para feedback imediato; `FormData` pode reduzir estado local. Compartilhar schema evita duplicação, mas regras de autorização e consultas ao banco pertencem ao servidor.

## 5. Implementação prática

Crie formulários para categoria e lançamento com labels, mensagens acessíveis e estado de envio. Um exemplo de schema parcial:

```ts
const categoriaSchema = z.object({ nome: z.string().trim().min(1) });
```

No servidor use `safeParse` ou tratamento equivalente; não confie no tipo TypeScript como validação em tempo de execução. Teste vazio, valor negativo, data inexistente e categoria inválida. Defina interpretação de vírgula e ponto sem calcular dinheiro com float.

## 6. Desafios

- Explique por que `parse` e `safeParse` têm comportamentos diferentes em falha.
- Implemente feedback acessível para erro de campo.
- Investigue diferenças entre data válida e texto no formato de data.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Entradas válidas e inválidas recebem feedback compreensível.
- [ ] O servidor rejeita dados adulterados independentemente do navegador.

**Aprendizado:**

- [ ] Distingo validação estrutural, regra de negócio e autorização.
- [ ] Justifico o formato escolhido para entrada monetária.

Commit sugerido: `feat: validar formularios financeiros`.

## 8. Referências

- [Fundamentos do Zod](https://zod.dev/basics)
- [Formulários acessíveis](https://www.w3.org/WAI/tutorials/forms/)
