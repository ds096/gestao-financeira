# Módulo 17 — Metas financeiras

## 1. Objetivo

Permitir que cada usuário defina e acompanhe uma meta de economia, com autorização do módulo 14.

## 2. Conceitos fundamentais

Uma meta tem objetivo e valor-alvo. O progresso compara o valor acumulado ao alvo. A forma de registrar esse acumulado afeta auditabilidade e complexidade; a meta não significa automaticamente uma transferência bancária.

## 3. Arquitetura e responsabilidades

Formulário coleta meta e progresso; servidor valida valores e propriedade; persistência registra a escolha de modelo; interface mostra progresso e situação da meta.

## 4. Decisões técnicas e trade-offs

Valor acumulado editável é simples, mas não guarda histórico; aportes individuais permitem rastrear alterações e demandam mais regras. Antes de modelar, decida correções, valor acima do alvo, prazo opcional e vínculo — ou ausência de vínculo — com lançamentos.

## 5. Implementação prática

Registre as regras decididas em `context.md`. Implemente criar, listar, editar e excluir metas e atualizar progresso. Valide valores e acesso de usuários. Mostre progresso com texto, não apenas cor; teste alvo zero, correção, meta concluída e tentativa de acesso por outro usuário.

## 6. Desafios

- Compare saldo manual com histórico de aportes.
- Defina o que acontece ao reduzir o alvo abaixo do acumulado.
- Explique como evitar contar um aporte duas vezes em relatórios.

## 7. Critérios de conclusão

**Implementação:**

- [ ] CRUD e progresso obedecem às regras registradas.
- [ ] Valor inválido e acesso alheio são rejeitados.

**Aprendizado:**

- [ ] Justifico a modelagem e explico suas limitações de histórico.
- [ ] Distingo meta, aporte e lançamento financeiro.

Commit sugerido: `feat: acompanhar metas de economia`.

## 8. Referências

- [Constraints no PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [Contexto e decisões](../context.md)
