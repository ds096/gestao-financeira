# Módulo 07 — Modelagem relacional e PostgreSQL

## 1. Objetivo

Modelar usuários, categorias, lançamentos e metas e praticar SQL antes do ORM. Utilize o planejamento do módulo 01.

## 2. Conceitos fundamentais

Tabelas guardam registros; chaves primárias identificam linhas e estrangeiras relacionam tabelas. Cardinalidade descreve quantos registros se relacionam. Normalização reduz duplicação; constraints preservam regras. Índices aceleram consultas específicas, mas ocupam espaço e tornam escritas mais custosas. Transações agrupam operações atomicamente.

Para dinheiro, use inteiro em centavos ou `NUMERIC` com escala definida; evite ponto flutuante. Uma data civil, como 2026-12-02, não é um instante UTC. Defina o fuso usado para períodos e relatórios.

## 3. Arquitetura e responsabilidades

PostgreSQL mantém integridade e responde consultas. A aplicação continua responsável por regras de negócio e autorização. Usuário possui lançamentos e metas; as categorias iniciais são copiadas para cada usuário.

## 4. Decisões técnicas e trade-offs

Centavos inteiros simplificam soma de moeda com duas casas; `NUMERIC` permite escala decimal configurada. Documente limites, conversão e arredondamento. Não suponha que transformar um `number` impreciso em decimal corrija erros anteriores.

## 5. Implementação prática

Desenhe entidades, PKs, FKs e cardinalidades. Em banco local de estudo, pratique `CREATE TABLE`, `INSERT`, `SELECT`, `JOIN`, `GROUP BY` e `SUM`. Por exemplo, com esquema de estudo adequado:

```sql
SELECT tipo, SUM(valor) AS total
FROM lancamento
WHERE usuario_id = 1
GROUP BY tipo;
```

Experimente `BEGIN`, uma alteração e `ROLLBACK`; teste uma constraint para valor positivo e uma referência inválida. Crie índice apenas após identificar uma consulta que o justifique. Use valores fictícios.

## 6. Desafios

- Calcule receitas menos despesas em um período com limites explicitados.
- Explique `JOIN`, atomicidade e por que índices não são gratuitos.
- Compare o resultado de 0,10 + 0,20 em float com decimal exato.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Modelo documenta entidades, chaves, cardinalidades e decisões pendentes.
- [ ] Consultas e rollback foram testados, incluindo erro de integridade.

**Aprendizado:**

- [ ] Explico normalização, transações, índice e precisão financeira.
- [ ] Distingo data civil, instante e fuso.

Commit sugerido: `docs: modelar dados financeiros`.

## 8. Referências

- [Tutorial SQL do PostgreSQL](https://www.postgresql.org/docs/current/tutorial-sql.html)
- [Tipos numéricos](https://www.postgresql.org/docs/current/datatype-numeric.html)

## 9. Decisões para a modelagem

- Datas civis são armazenadas como `DATE` no PostgreSQL; o dia atual é determinado no fuso `America/Sao_Paulo`.
- Lançamentos podem ter datas futuras.
- O atributo `status` da categoria será um ENUM com os valores `Ativa` e `Arquivada`.
- A chave estrangeira de lançamento para categoria deve impedir a exclusão de uma categoria referenciada, por exemplo com `ON DELETE RESTRICT`. A verificação do status é uma regra adicional; a chave estrangeira não a realiza.
- O atributo `tipo` da categoria será um ENUM com os valores `Receita` e `Despesa`.
- Uma categoria com lançamentos associados não pode ter seu tipo alterado.
- Categorias sem lançamentos associados podem ser excluídas definitivamente; categorias com lançamentos associados não podem ser excluídas, mas podem ser arquivadas. O arquivamento preserva os vínculos e o histórico e impede a seleção em novos lançamentos.
- A forma de garantir a integridade entre usuário e categoria no banco ainda está em estudo.
