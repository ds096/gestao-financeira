# Trilha de estudos — Gestão Financeira Pessoal

Este projeto tem dois objetivos: aprender desenvolvimento full stack e construir uma aplicação para portfólio. A implementação será realizada progressivamente, com orientação e desafios.

## Como estudo

O aprendizado acontece enquanto desenvolvo a aplicação, por meio de módulos que combinam conceitos, decisões de projeto, exercícios e implementação progressiva. Em cada etapa, estudo o tema, resolvo desafios, aplico o conhecimento no projeto e reviso o resultado. As regras e decisões do produto ficam registradas no [contexto do projeto](context.md).

A trilha começa com Next.js full stack e avança para testes, segurança e arquitetura. Depois, está prevista uma migração gradual do backend para NestJS como exercício de aprendizado.

## Módulos e conceitos

| Módulo                                                                                        | Principais conceitos                                                                       |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [01 — Planejamento e visão do sistema](modulos-estudo/modulo-01-planejamento.md)              | MVP, histórias de usuário, regras de negócio, critérios de aceitação e entidades.          |
| [02 — Ambiente, Next.js, TypeScript e Git](modulos-estudo/modulo-02-configuracao-ambiente.md) | Node.js, npm, TypeScript, configuração do projeto e versionamento com Git.                 |
| [03 — Fundamentos de React](modulos-estudo/modulo-03-react.md)                                | Componentes, props, estado, eventos, imutabilidade, listas e hooks.                        |
| [04 — App Router, navegação e layouts](modulos-estudo/modulo-04-app-router.md)                | Rotas, páginas, layouts, navegação e segmentos dinâmicos.                                  |
| [05 — Interface, componentes e responsividade](modulos-estudo/modulo-05-interface.md)         | HTML semântico, acessibilidade, Tailwind CSS, componentes e responsividade.                |
| [06 — Componentes e renderização no Next.js](modulos-estudo/modulo-06-renderizacao.md)        | Server e Client Components, hidratação, estratégias de renderização, carregamento e erros. |
| [07 — Modelagem relacional e PostgreSQL](modulos-estudo/modulo-07-postgresql.md)              | Entidades, chaves primárias e estrangeiras, integridade, SQL, transações e normalização.   |
| [08 — Prisma, migrations e persistência](modulos-estudo/modulo-08-prisma.md)                  | ORM, modelos, migrations, seed e acesso ao PostgreSQL.                                     |
| [09 — Arquitetura inicial](modulos-estudo/modulo-09-arquitetura.md)                           | Separação de responsabilidades, coesão, acoplamento e persistência.                        |
| [10 — Formulários e validação](modulos-estudo/modulo-10-formularios.md)                       | Formulários acessíveis, Zod e validação no cliente e no servidor.                          |
| [11 — Server Actions e categorias](modulos-estudo/modulo-11-categorias.md)                    | Server Actions, CRUD, validação e ciclo de vida das categorias.                            |
| [12 — Receitas e despesas](modulos-estudo/modulo-12-lancamentos.md)                           | CRUD de lançamentos, valores monetários, datas e saldos.                                   |
| [13 — Autenticação e sessões](modulos-estudo/modulo-13-autenticacao.md)                       | Login, sessões, cookies, senhas e recuperação de conta.                                    |
| [14 — Autorização e isolamento](modulos-estudo/modulo-14-seguranca.md)                        | Controle de acesso, isolamento entre usuários e segurança das operações.                   |
| [15 — Pesquisa, filtros e paginação](modulos-estudo/modulo-15-filtros.md)                     | Filtros, ordenação, parâmetros de URL, debounce e paginação.                               |
| [16 — Dashboard e gráficos financeiros](modulos-estudo/modulo-16-dashboard.md)                | Agregações, indicadores financeiros, gráficos e acessibilidade.                            |
| [17 — Metas financeiras](modulos-estudo/modulo-17-metas.md)                                   | Metas de economia, aportes, histórico e cálculo de progresso.                              |
| [18 — Testes automatizados](modulos-estudo/modulo-18-testes.md)                               | Testes unitários, de integração e ponta a ponta; Vitest e Playwright.                      |
| [19 — Cache e desempenho](modulos-estudo/modulo-19-desempenho.md)                             | Cache, revalidação, medição de desempenho, consultas e índices.                            |
| [20 — SOLID e evolução da arquitetura](modulos-estudo/modulo-20-refatoracao.md)               | SOLID, refatoração, acoplamento e evolução da arquitetura.                                 |
| [21 — NestJS e APIs REST](modulos-estudo/modulo-21-nestjs.md)                                 | HTTP, API REST, controllers, services, módulos e injeção de dependências.                  |
| [22 — Migração do backend](modulos-estudo/modulo-22-migracao-backend.md)                      | Contratos de API, migração incremental e estratégia de retorno.                            |
| [23 — Integração e segurança entre aplicações](modulos-estudo/modulo-23-integracao.md)        | Comunicação entre aplicações, credenciais, CORS e tratamento de falhas.                    |
| [24 — Docker e ambientes](modulos-estudo/modulo-24-docker.md)                                 | Imagens, containers, volumes, redes e Docker Compose.                                      |
| [25 — CI/CD, publicação e manutenção](modulos-estudo/modulo-25-publicacao.md)                 | Integração contínua, publicação, HTTPS, backup e monitoramento.                            |

## Decisão de modelagem: categorias e lançamentos

As tabelas `categorias` e `lancamentos` terão `usuario_id`. Na tabela `categorias`, o par `(id, usuario_id)` terá uma restrição de unicidade; em `lancamentos`, a chave estrangeira composta `(categoria_id, usuario_id)` referenciará esse par. Assim, o banco garante que o lançamento e sua categoria pertençam ao mesmo usuário.

O servidor obterá o usuário da sessão autenticada e autorizará cada operação. A chave estrangeira garante a consistência entre os registros, mas não identifica nem autoriza quem está fazendo a requisição. Manter o usuário nas duas tabelas permite filtrar lançamentos diretamente pelo dono, em troca de repetir a informação e exigir a restrição composta.

Os módulos 11 e 12 usarão apenas dados fictícios locais até os controles de autenticação e isolamento estarem concluídos.

## Tecnologia prevista

TypeScript, React, Next.js App Router, Tailwind CSS, shadcn/ui, PostgreSQL, Prisma, Zod, Auth.js, Recharts, Vitest, Playwright, Git, GitHub Actions, Docker e NestJS. As versões estáveis e compatíveis devem ser conferidas quando cada tecnologia for introduzida. Evite bibliotecas e abstrações sem necessidade.

As possibilidades fora do MVP estão em [expansões futuras](expansoes-futuras.md).

## O que acontece ao abrir a página?

Na primeira visita, de forma simplificada:

1. No servidor, os Server Components são executados. O Next.js também usa os Client Components para produzir o HTML inicial.
2. O navegador recebe esse HTML, informações sobre a árvore dos componentes e o JavaScript necessário para os Client Components.
3. O React executa os Client Components no navegador e tenta associar sua lógica à interface que já aparece na tela. Esse processo é a hidratação.
