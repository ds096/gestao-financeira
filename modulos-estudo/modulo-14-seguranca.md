# Módulo 14 — Autorização e isolamento

## 1. Objetivo

Garantir que cada pessoa acesse somente seus dados, aplicando a sessão do módulo 13 a todos os recursos.

## 2. Conceitos fundamentais

Menor privilégio limita acesso ao necessário. SQL injection explora consultas construídas indevidamente; XSS executa código injetado na interface; CSRF induz operações autenticadas indevidas. CORS é uma política de navegador e não substitui autenticação ou autorização.

## 3. Arquitetura e responsabilidades

Cada action e endpoint obtém identidade confiável no servidor. Leituras, alterações e exclusões filtram pelo dono; relacionamentos também devem ser validados, inclusive ao associar categoria a lançamento. Um ID recebido do cliente não comprova propriedade.

## 4. Decisões técnicas e trade-offs

Checar acesso em layout melhora navegação, mas não protege endpoints isoladamente. O controle efetivo deve ocorrer em cada operação e na camada de acesso aos dados. Evite revelar se um recurso alheio existe quando isso não for necessário.

## 5. Implementação prática

Associe lançamentos e metas ao usuário; implemente o modelo escolhido para categorias iniciais e privadas. Limite consultas e mutações ao usuário da sessão. Crie dois usuários fictícios e teste leitura, edição, exclusão e criação com categoria do outro usuário; teste também acesso anônimo. Revise logs e erros para não expor dados financeiros ou credenciais.

## 6. Desafios

- Envie o ID de um recurso de outro usuário e observe o resultado.
- Explique medidas distintas contra XSS, CSRF e SQL injection.
- Investigue o que ocorre se somente a interface esconder o botão de edição.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Dois usuários não conseguem ler nem modificar os recursos um do outro.
- [ ] Categoria alheia e requisição anônima são rejeitadas no servidor.

**Aprendizado:**

- [ ] Explico menor privilégio e por que CORS não é autorização.
- [ ] Consigo identificar verificações ausentes em actions e endpoints.

Commit sugerido: `fix: isolar dados por usuario`.

## 8. Referências

- [Autenticação e autorização no Next.js](https://nextjs.org/docs/app/guides/authentication)
- [OWASP — controle de acesso](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
