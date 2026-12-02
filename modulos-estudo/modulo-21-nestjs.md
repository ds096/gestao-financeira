# Módulo 21 — NestJS e APIs REST

## 1. Objetivo

Criar uma API de estudo independente e compreender HTTP antes da migração do módulo 22.

## 2. Conceitos fundamentais

HTTP transporta requisições e respostas. GET consulta; POST cria; PATCH altera parcialmente; DELETE remove conforme contrato. Códigos como 200, 201, 400, 401, 403 e 404 indicam resultados diferentes. Em NestJS, controllers recebem requisições, services executam regras, modules organizam dependências e DTOs descrevem entradas. Injeção de dependências fornece colaboradores.

## 3. Arquitetura e responsabilidades

Cliente → controller → validação → service → persistência. Controller traduz HTTP; service não precisa conhecer detalhes visuais. Promises e `async/await` permitem aguardar operações assíncronas; erros devem ser tratados no limite adequado.

## 4. Decisões técnicas e trade-offs

Backend separado permite diferentes clientes e ciclos de implantação, mas acrescenta infraestrutura, rede e autenticação entre serviços. O Next.js full stack continua uma alternativa válida, frequentemente mais simples para equipes pequenas.

## 5. Implementação prática

Siga a instalação oficial do NestJS e crie API de estudo em pasta separada. Implemente recurso fictício com GET e POST, DTO validado e respostas de erro consistentes. Faça requisições com ferramenta HTTP e observe método, cabeçalhos, corpo e status. Registre logs sem credenciais ou dados financeiros sensíveis.

## 6. Desafios

- Explique 401 e 403 com exemplos.
- Investigue diferença entre PUT e PATCH.
- Identifique por que uma regra de negócio extensa não pertence ao controller.

## 7. Critérios de conclusão

**Implementação:**

- [ ] GET e POST de estudo respondem corretamente a dados válidos e inválidos.
- [ ] Erros inesperados não expõem detalhes internos.

**Aprendizado:**

- [ ] Explico controllers, services, modules, DTOs e injeção.
- [ ] Consigo descrever uma requisição HTTP completa.

Commit sugerido: `feat: iniciar api de estudo NestJS`.

## 8. Referências

- [Primeiros passos NestJS](https://docs.nestjs.com/first-steps)
- [Controllers](https://docs.nestjs.com/controllers)
