# Módulo 18 — Testes automatizados

## 1. Objetivo

Adicionar uma rede de segurança para regras, persistência, interface e isolamento, aproveitando os fluxos dos módulos 11–17.

## 2. Conceitos fundamentais

Teste unitário verifica uma unidade; integração exercita partes em conjunto; E2E percorre uma jornada. Um stub fornece respostas pré-definidas; um mock verifica interações simuladas. Cobertura mostra trechos executados, mas não garante que os testes verifiquem os comportamentos certos.

## 3. Arquitetura e responsabilidades

Vitest executa testes de funções, componentes e integração conforme configuração. Um banco separado contém apenas dados de teste. Playwright controla o navegador para jornadas completas. Limpeza e dados reprodutíveis evitam dependência entre testes.

## 4. Decisões técnicas e trade-offs

Mocks tornam testes rápidos, mas podem esconder falhas de integração. Testes E2E cobrem fluxos reais, porém são mais lentos e exigem ambiente estável. Escolha a menor combinação que proteja os riscos importantes.

## 5. Implementação prática

Teste cálculo de dinheiro e validações; teste persistência em banco de teste isolado; crie cenários de autorização com dois usuários. Com Playwright, teste login, criação de despesa e feedback de erro. Confirme variáveis de ambiente antes de limpar dados: nunca execute limpeza em produção.

## 6. Desafios

- Introduza uma falha controlada no cálculo e confirme que um teste falha.
- Compare mock e stub com um exemplo concreto.
- Identifique uma regra importante que poderia ter cobertura alta e teste fraco.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Testes unitários, integração e uma jornada E2E executam de forma reproduzível.
- [ ] Tentativa de acesso entre usuários está coberta.

**Aprendizado:**

- [ ] Explico o propósito e o limite de cada nível de teste.
- [ ] Identifico quais dependências precisam ser reais em um teste de integração.

Commit sugerido: `test: cobrir fluxos e isolamento`.

## 8. Referências

- [Vitest](https://vitest.dev/guide/)
- [Playwright](https://playwright.dev/docs/intro)
