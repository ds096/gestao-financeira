# Módulo 13 — Autenticação e sessões

## 1. Objetivo

Identificar usuários e manter sessões para o sistema construído nos módulos anteriores. A autorização por recurso será reforçada no módulo 14.

## 2. Conceitos fundamentais

Autenticação responde quem é o usuário; autorização determina o que ele pode fazer. Sessão mantém identidade entre requisições; cookie é um mecanismo de transporte. JWT é um formato de token e não equivale por definição a sessão segura. Senhas, se usadas, exigem hash próprio para senhas com salt e fluxo seguro de recuperação.

## 3. Arquitetura e responsabilidades

O método de login comprova identidade; Auth.js integra o método escolhido; o servidor valida a sessão e obtém um identificador confiável. A interface apresenta entrada e saída, sem decidir permissões.

## 4. Decisões técnicas e trade-offs

Um provedor externo reduz o trabalho de senha, mas depende de terceiro. Credenciais próprias exigem segurança, recuperação e proteção contra abuso. Sessões em banco facilitam revogação; tokens exigem estratégia de expiração e revogação. Confira as restrições do provedor de credenciais na versão do Auth.js escolhida.

## 5. Implementação prática

Defina método de login e registre a escolha. Siga a documentação oficial atual do Auth.js para Next.js, configure segredos fora do repositório e implemente entrada e saída. Examine cookies `HttpOnly`, `Secure` e `SameSite`, respeitando diferenças entre desenvolvimento e HTTPS em produção. Teste acesso sem sessão, sessão expirada e logout.

## 6. Desafios

- Explique diferença entre autenticar e autorizar.
- Investigue o que acontece ao revogar uma sessão ou trocar uma credencial.
- Desenhe os passos entre login e leitura da sessão pelo servidor.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Entrada e saída funcionam; falhas não expõem segredos.
- [ ] O servidor identifica ausência ou expiração de sessão.

**Aprendizado:**

- [ ] Explico cookies, sessão, JWT e as decisões do método escolhido.
- [ ] Identifico responsabilidades não fornecidas automaticamente pelo provedor.

Commit sugerido: `feat: adicionar autenticacao`.

## 8. Referências

- [Auth.js — primeiros passos](https://authjs.dev/getting-started)
- [Auth.js — credenciais](https://authjs.dev/getting-started/authentication/credentials)
