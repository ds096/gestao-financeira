# Módulo 20 — SOLID e evolução da arquitetura

## 1. Objetivo

Refatorar um problema real de arquitetura mantendo comportamento e testes dos módulos anteriores.

## 2. Conceitos fundamentais

SOLID reúne princípios de responsabilidade única, aberto/fechado, substituição, segregação de interfaces e inversão de dependências. DRY reduz duplicação de conhecimento; KISS favorece simplicidade; YAGNI evita construir necessidades ainda inexistentes. Dívida técnica representa custo futuro associado a escolhas atuais.

## 3. Arquitetura e responsabilidades

Regras de domínio devem ser compreensíveis sem depender de componentes visuais. Casos de uso coordenam operações; persistência fornece acesso aos dados. Testes verificam comportamento ao mudar a estrutura.

## 4. Decisões técnicas e trade-offs

Repository e injeção de dependências podem facilitar substituição e testes, mas abstrações artificiais custam manutenção. Organizar por funcionalidade mantém regras relacionadas próximas; camadas horizontais podem ser úteis conforme tamanho e equipe.

## 5. Implementação prática

Identifique um acoplamento observado, descreva o problema e proteja o comportamento com testes. Refatore em pequenos passos, rode os testes e registre uma decisão arquitetural curta: contexto, alternativas, escolha e consequências. Não crie infraestrutura para expansões futuras que ainda não existem.

## 6. Desafios

- Aplique dois princípios SOLID a exemplos concretos do projeto.
- Identifique duplicação acidental e duplicação de conhecimento.
- Justifique uma interface que resolveu não criar.

## 7. Critérios de conclusão

**Implementação:**

- [ ] O comportamento permanece correto após refatoração e os testes passam.
- [ ] A decisão documenta benefício e custo da mudança.

**Aprendizado:**

- [ ] Explico SOLID, KISS, DRY e YAGNI com exemplos.
- [ ] Identifico dívida técnica e critérios para priorizá-la.

Commit sugerido: `refactor: reduzir acoplamento em lancamentos`.

## 8. Referências

- [Dívida técnica — Martin Fowler](https://martinfowler.com/bliki/TechnicalDebt.html)
- [Padrão de serviço](https://martinfowler.com/eaaCatalog/serviceLayer.html)
