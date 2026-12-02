# Módulo 19 — Cache e desempenho

## 1. Objetivo

Diagnosticar gargalos e aplicar otimizações medidas ao sistema testado no módulo 18.

## 2. Conceitos fundamentais

Cache reutiliza resultados, mas pode apresentar dados desatualizados; revalidação define quando atualizá-los. O problema N+1 ocorre quando uma consulta adicional é feita para cada item. Core Web Vitals medem aspectos de experiência; profiling ajuda a localizar trabalho custoso. `useMemo` e `useCallback` têm custos e não devem ser aplicados automaticamente.

## 3. Arquitetura e responsabilidades

Navegador, servidor, framework e banco possuem mecanismos diferentes de cache. A estratégia deve proteger dados individuais e atualizar a interface após alterações. Índices apoiam consultas específicas; a aplicação deve evitar buscar mais dados que precisa.

## 4. Decisões técnicas e trade-offs

Consistência e privacidade podem valer mais que um ganho de cache em dados financeiros. Um índice acelera certas leituras, mas impacta escrita e armazenamento. Comece com medição e compare antes e depois.

## 5. Implementação prática

Meça uma lista e uma agregação com ferramentas do navegador e `EXPLAIN` em banco de teste. Identifique possíveis consultas N+1 e avalie paginação e índice. Estude a documentação de cache da versão Next instalada: comportamentos e opções diferem entre modelos. Teste que alterações aparecem conforme a política escolhida e que cache não mistura usuários.

## 6. Desafios

- Registre métricas antes e depois de uma otimização.
- Explique quando `useMemo` e `useCallback` não ajudam.
- Crie um cenário em que dado de cache fica obsoleto após edição.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Uma hipótese foi medida antes e depois; dados privados permanecem isolados.
- [ ] Uma mutação apresenta atualização de dados conforme a política adotada.

**Aprendizado:**

- [ ] Distingo cache de cliente, servidor e banco.
- [ ] Explico N+1, revalidação e custo dos índices.

Commit sugerido: `perf: otimizar consulta medida`.

## 8. Referências

- [Cache e revalidação no Next.js](https://nextjs.org/docs/app/getting-started/revalidating)
- [EXPLAIN no PostgreSQL](https://www.postgresql.org/docs/current/using-explain.html)
