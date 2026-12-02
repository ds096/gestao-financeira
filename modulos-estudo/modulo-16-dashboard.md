# Módulo 16 — Dashboard e gráficos financeiros

## 1. Objetivo

Construir indicadores por período e visualização de despesas com dados autorizados dos módulos anteriores.

## 2. Conceitos fundamentais

Agregações como `SUM` e `GROUP BY` calculam totais e agrupamentos. Saldo do período é receitas menos despesas dentro do intervalo; saldo acumulado exige definição de saldo inicial e períodos anteriores. Gráficos precisam de alternativa textual ou tabela.

## 3. Arquitetura e responsabilidades

O servidor calcula agregações no banco por usuário e período. A página recebe valores resumidos; um componente cliente pode apresentar o gráfico com Recharts e uma tabela acessível.

## 4. Decisões técnicas e trade-offs

Agrupar no banco reduz transferência; agrupar no cliente pode bastar para conjunto pequeno já carregado. Não calcule indicadores do período usando somente os registros da página atual.

## 5. Implementação prática

Mostre receitas, despesas e saldo do período; agrupe despesas por categoria. Compare SQL e Prisma: `SELECT categoria_id, SUM(valor) FROM lancamento WHERE usuario_id = ... GROUP BY categoria_id`. Inclua os limites de período e o escopo de usuário reais na implementação; não interpolar SQL inseguro. Teste período vazio e compare valores com a lista completa.

## 6. Desafios

- Explique diferença entre saldo do mês e saldo acumulado.
- Confronte total do gráfico com soma dos lançamentos filtrados.
- Proponha apresentação acessível sem depender de cor.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Indicadores e agrupamento batem com os dados do período.
- [ ] Estado vazio e alternativa acessível ao gráfico estão disponíveis.

**Aprendizado:**

- [ ] Explico agregação SQL e por que paginação não deve limitar o total.
- [ ] Identifico como propriedade e fuso influenciam os resultados.

Commit sugerido: `feat: apresentar dashboard financeiro`.

## 8. Referências

- [Agregações no PostgreSQL](https://www.postgresql.org/docs/current/tutorial-agg.html)
- [Recharts](https://recharts.org/)
