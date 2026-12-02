# Módulo 22 — Migração do backend

## 1. Objetivo

Migrar gradualmente recursos do Next.js para NestJS preservando os comportamentos e controles existentes.

## 2. Conceitos fundamentais

Contrato de API define entradas, saídas e erros. Migração incremental move uma funcionalidade por vez e permite comparar resultados. Rollback é o plano de retorno a uma versão anterior; dados e esquemas também precisam ser considerados.

## 3. Arquitetura e responsabilidades

Next.js apresenta interface e comunica-se com NestJS; controller traduz HTTP; serviço aplica regras e persistência consulta banco. Durante a transição, defina qual implementação é responsável pela escrita de cada recurso.

## 4. Decisões técnicas e trade-offs

Migração por recurso reduz o tamanho de cada mudança, mas mantém duas arquiteturas temporariamente. Migração integral reduz coexistência e aumenta risco de regressão. Evite escrita simultânea não coordenada no mesmo recurso.

## 5. Implementação prática

Defina contrato e testes de categorias; migre esse recurso primeiro. Compare resultado, erros e autorização com a versão anterior antes de migrar lançamentos e metas. Documente sequência, fonte de escrita, tratamento de falha e retorno seguro. Não interprete migração como justificativa para enfraquecer o isolamento implementado.

## 6. Desafios

- Proponha uma migração reversível para categorias.
- Compare respostas antigas e novas para entrada inválida e usuário sem permissão.
- Explique o risco de duas aplicações gravarem o mesmo recurso com regras diferentes.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Recursos migrados preservam regras e testes relevantes.
- [ ] O plano de retorno e a responsabilidade de escrita estão documentados.

**Aprendizado:**

- [ ] Explico contratos, migração gradual e custo de convivência.
- [ ] Comparo arquitetura inicial e final com ganhos e perdas.

Commit sugerido: `feat: migrar categorias para api`.

## 8. Referências

- [Validação no NestJS](https://docs.nestjs.com/techniques/validation)
- [Migração de dados expand-and-contract](https://www.prisma.io/docs/guides/database/data-migration)
