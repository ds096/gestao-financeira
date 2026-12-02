# Módulo 23 — Integração e segurança entre aplicações

## 1. Objetivo

Proteger o fluxo entre Next.js e NestJS e tratar falhas de comunicação após a migração.

## 2. Conceitos fundamentais

CORS controla determinadas chamadas entre origens em navegadores; não impede clientes independentes nem autoriza usuários. Credenciais podem circular por cookies ou tokens conforme arquitetura. Falhas de rede, tempo limite e expiração de sessão são diferentes de uma recusa de autorização.

## 3. Arquitetura e responsabilidades

Navegador ou servidor Next chama NestJS. A API valida credenciais, autorização e entrada independentemente da origem. A interface traduz erros em mensagens úteis sem revelar detalhes internos.

## 4. Decisões técnicas e trade-offs

Um backend for frontend pode manter credenciais no servidor, acrescentando uma camada. Tokens no navegador podem simplificar chamadas diretas, mas exigem cuidados próprios de exposição e expiração. A decisão depende de domínios, implantação e método de autenticação.

## 5. Implementação prática

Desenhe login, sessão, chamada e revogação para as origens efetivas. Configure CORS com origens explícitas quando necessário, credenciais somente conforme necessidade e proteção CSRF quando aplicável. Implemente tratamento de sessão expirada, timeout e resposta inesperada. Teste recurso de outro usuário e API chamada sem interface.

## 6. Desafios

- Explique por que CORS não bloqueia um cliente HTTP malicioso.
- Compare chamadas a partir do navegador e do servidor Next.
- Descreva como a API rejeita token expirado ou recurso alheio.

## 7. Critérios de conclusão

**Implementação:**

- [ ] API exige identidade e autorização sem depender da interface.
- [ ] Falhas de rede e sessão expirada são tratadas com clareza.

**Aprendizado:**

- [ ] Explico CORS, CSRF e implicações de cookies e tokens.
- [ ] Justifico a arquitetura de comunicação escolhida.

Commit sugerido: `feat: proteger integracao entre aplicacoes`.

## 8. Referências

- [CORS no NestJS](https://docs.nestjs.com/security/cors)
- [Autorização no NestJS](https://docs.nestjs.com/security/authorization)
