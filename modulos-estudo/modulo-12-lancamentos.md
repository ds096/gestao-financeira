# Módulo 12 — Receitas e despesas

## 1. Objetivo

Construir CRUD de lançamentos com precisão e validação, sobre as categorias e persistência anteriores. Mantenha apenas dados fictícios locais até implementar isolamento.

## 2. Conceitos fundamentais

Receita e despesa podem ter valor positivo e tipo separado; o cálculo atribui sinal de acordo com o tipo. Data de lançamento é uma data civil. Saldo do período considera lançamentos do intervalo e não equivale necessariamente ao saldo acumulado.

## 3. Arquitetura e responsabilidades

Formulário envia entrada; servidor valida tipo, descrição, data, valor e categoria; serviço aplica regras; banco mantém integridade. A listagem apresenta feedback para ausência de dados e falha.

## 4. Decisões técnicas e trade-offs

Centavos inteiros ou decimal exato são opções; escolha uma, defina limites e arredondamento. Exclusão física é simples; exclusão lógica preserva histórico, mas exige filtros e regras adicionais. A escolha ainda precisa ser registrada.

## 5. Implementação prática

Implemente criar, editar, listar e excluir, incluindo observação opcional. Garanta valor maior que zero e uma categoria válida para a regra escolhida. Use dados fictícios. Teste data inválida, valor vazio ou negativo, mudança de tipo, categoria inexistente e erro de banco. Compare `0,10 + 0,20` com o resultado esperado em sua representação.

## 6. Desafios

- Explique como converter uma entrada brasileira como `12,50` para a representação escolhida.
- Crie casos para edição e exclusão de lançamento.
- Calcule saldo de três receitas e despesas e justifique o sinal.

## 7. Critérios de conclusão

**Implementação:**

- [ ] CRUD funciona e erros são apresentados de forma compreensível.
- [ ] O tratamento monetário mantém precisão nos casos testados.

**Aprendizado:**

- [ ] Explico diferença entre data civil, instante e saldo de período.
- [ ] Consigo justificar persistência e exclusão escolhidas.

Commit sugerido: `feat: gerenciar lancamentos financeiros`.

## 8. Referências

- [Precisão numérica no PostgreSQL](https://www.postgresql.org/docs/current/datatype-numeric.html)
- [Tratamento de erros no Next.js](https://nextjs.org/docs/app/getting-started/error-handling)
