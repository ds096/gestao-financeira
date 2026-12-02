# Módulo 11 — Server Actions e categorias

## 1. Objetivo

Criar o CRUD de categorias sobre as camadas dos módulos 08–10. Até os módulos 13 e 14, use apenas dados fictícios localmente.

## 2. Conceitos fundamentais

Uma Server Action é uma função de servidor usada em mutações da interface. Route Handlers expõem endpoints HTTP. Ambos recebem entradas não confiáveis e precisam validar, tratar falhas e, após autenticação, autorizar cada operação.

## 3. Arquitetura e responsabilidades

Formulário → action → validação → função de aplicação → Prisma → banco. A interface apresenta o resultado e atualiza a listagem conforme a estratégia da versão do Next.js.

## 4. Decisões técnicas e trade-offs

Use uma action para a mutação da interface Next; um Route Handler faz sentido quando um contrato HTTP independente é necessário. Para exclusão de categoria em uso, impedir preserva histórico; arquivar adiciona flexibilidade e regras. Decida e documente antes de implementar.

## 5. Implementação prática

Implemente criar, listar, editar e excluir categoria, respeitando o modelo escolhido para categorias iniciais. Defina nome obrigatório, duplicidade, tratamento de vínculo e retorno de erro. Teste cadastro válido, nome vazio, duplicidade conforme sua regra e exclusão de categoria vinculada. Não exponha a aplicação desprotegida na internet.

## 6. Desafios

- Descreva o que muda se categorias iniciais forem compartilhadas.
- Compare uma action com um `POST` em Route Handler.
- Identifique o que deverá mudar quando houver múltiplos usuários.

## 7. Critérios de conclusão

**Implementação:**

- [ ] CRUD funciona localmente com dados fictícios e feedback de erro.
- [ ] Exclusão de categoria usada segue a regra documentada.

**Aprendizado:**

- [ ] Explico fluxo de mutação e diferenças entre action e endpoint.
- [ ] Identifico os controles de autorização ainda necessários.

Commit sugerido: `feat: gerenciar categorias locais`.

## 8. Referências

- [Atualização de dados no Next.js](https://nextjs.org/docs/app/getting-started/updating-data)
- [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers)
