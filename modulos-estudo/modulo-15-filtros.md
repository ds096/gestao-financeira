# Módulo 15 — Pesquisa, filtros e paginação

## 1. Objetivo

Encontrar lançamentos por critérios e limitar resultados, usando as consultas protegidas do módulo 14.

## 2. Conceitos fundamentais

Filtro restringe resultados; ordenação define a sequência; paginação limita o volume por resposta. Debounce agrupa entradas digitadas em um intervalo para evitar consultas a cada tecla. Parâmetros de URL permitem compartilhar e recuperar filtros.

## 3. Arquitetura e responsabilidades

Interface reúne filtros; URL transporta parâmetros; servidor valida tipo, datas e paginação e consulta apenas dados autorizados. O banco executa filtros e ordenação; interface apresenta resultados, vazio e erro.

## 4. Decisões técnicas e trade-offs

Offset permite pular para uma página e é simples, mas pode ser custoso em páginas profundas e variar com inserções. Cursor favorece listas grandes com ordenação estável, mas dificulta salto arbitrário. Comece com offset se o volume justificar simplicidade.

## 5. Implementação prática

Adicione pesquisa por descrição, filtros por tipo, categoria e intervalo de datas, ordenação e paginação. Valide datas invertidas e parâmetros manipulados; inclua critério secundário estável de ordenação. Implemente debounce na pesquisa sem prejudicar uso por teclado. Meça antes de criar índices.

## 6. Desafios

- Teste pesquisa vazia, intervalo sem dados e URL com página inválida.
- Compare offset e cursor quando um lançamento é inserido entre páginas.
- Explique quais parâmetros devem voltar à primeira página ao mudar filtro.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Pesquisa, filtros e paginação funcionam sem expor dados de outros usuários.
- [ ] Entradas inválidas e lista vazia têm tratamento claro.

**Aprendizado:**

- [ ] Explico debounce e ordenação estável.
- [ ] Justifico a estratégia de paginação escolhida.

Commit sugerido: `feat: filtrar e paginar lancamentos`.

## 8. Referências

- [LIMIT e OFFSET no PostgreSQL](https://www.postgresql.org/docs/current/queries-limit.html)
- [Parâmetros de busca no Next.js](https://nextjs.org/docs/app/api-reference/functions/use-search-params)
