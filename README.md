# Trilha de estudos — Gestão Financeira Pessoal

Este projeto tem dois objetivos: aprender desenvolvimento full stack e construir uma aplicação para portfólio. A implementação será realizada progressivamente, com orientação e desafios neste chat.

## Como estudar

Leia os conceitos, execute as atividades, tente resolver os desafios e confira os critérios de conclusão. Registre decisões no [contexto](context.md), use Git desde o início e peça revisão quando necessário. O primeiro módulo está em [Planejamento](modulos/modulo-01-planejamento.md).

## Evolução prevista

1. **Next.js full stack:** fundamentos de React e App Router; interface; PostgreSQL e SQL; Prisma; formulários; categorias e lançamentos; autenticação e isolamento; filtros, dashboard e metas.
2. **Consolidação:** testes, segurança, desempenho, cache, SOLID e refatoração. Esses assuntos também devem ser praticados ao longo da primeira etapa.
3. **Backend independente:** NestJS, APIs REST, migração gradual, integração e segurança, Docker, CI/CD e publicação. A separação é uma experiência pedagógica, não uma evolução necessariamente superior.

## Sequência proposta

| Nº  | Tema                                                                              | Dependência principal                |
| --- | --------------------------------------------------------------------------------- | ------------------------------------ |
| 01  | [Planejamento e requisitos](modulos/modulo-01-planejamento.md)                    | —                                    |
| 02  | [Ambiente, Next.js, TypeScript e Git](modulos/modulo-02-configuracao-ambiente.md) | 01                                   |
| 03  | [React](modulos/modulo-03-react.md)                                               | 02                                   |
| 04  | [App Router e navegação](modulos/modulo-04-app-router.md)                         | 03                                   |
| 05  | [Interface e responsividade](modulos/modulo-05-interface.md)                      | 04                                   |
| 06  | [Renderização e componentes](modulos/modulo-06-renderizacao.md)                   | 03–05                                |
| 07  | [Modelagem relacional, PostgreSQL e SQL](modulos/modulo-07-postgresql.md)         | 01–02                                |
| 08  | [Prisma e persistência](modulos/modulo-08-prisma.md)                              | 07                                   |
| 09  | [Arquitetura inicial](modulos/modulo-09-arquitetura.md)                           | 06–08                                |
| 10  | [Formulários e Zod](modulos/modulo-10-formularios.md)                             | 05, 09                               |
| 11  | [Server Actions e categorias](modulos/modulo-11-categorias.md)                    | 08–10                                |
| 12  | [Receitas e despesas](modulos/modulo-12-lancamentos.md)                           | 11                                   |
| 13  | [Autenticação e sessões](modulos/modulo-13-autenticacao.md)                       | 08–12                                |
| 14  | [Autorização e isolamento](modulos/modulo-14-seguranca.md)                        | 13                                   |
| 15  | [Pesquisa, filtros e paginação](modulos/modulo-15-filtros.md)                     | 12, 14                               |
| 16  | [Dashboard e gráficos](modulos/modulo-16-dashboard.md)                            | 12, 14–15                            |
| 17  | [Metas financeiras](modulos/modulo-17-metas.md)                                   | 10, 14                               |
| 18  | [Testes automatizados](modulos/modulo-18-testes.md)                               | 09–17                                |
| 19  | [Cache e desempenho](modulos/modulo-19-desempenho.md)                             | 15–18                                |
| 20  | [SOLID e refatoração](modulos/modulo-20-refatoracao.md)                           | 18–19                                |
| 21  | [NestJS e APIs REST](modulos/modulo-21-nestjs.md)                                 | 20                                   |
| 22  | [Migração do backend](modulos/modulo-22-migracao-backend.md)                      | 21                                   |
| 23  | [Integração e segurança](modulos/modulo-23-integracao.md)                         | 13–14, 22                            |
| 24  | [Docker e ambientes](modulos/modulo-24-docker.md)                                 | 02; pode ser antecipado para o banco |
| 25  | [CI/CD, publicação e manutenção](modulos/modulo-25-publicacao.md)                 | 18, 23–24                            |

Os módulos 11 e 12 devem usar apenas dados fictícios locais até os controles de autenticação e isolamento estarem concluídos. Não publique dados reais em protótipos desprotegidos.

## Tecnologia prevista

TypeScript, React, Next.js App Router, Tailwind CSS, shadcn/ui, PostgreSQL, Prisma, Zod, Auth.js, Recharts, Vitest, Playwright, Git, GitHub Actions, Docker e NestJS. As versões estáveis e compatíveis devem ser conferidas quando cada tecnologia for introduzida. Evite bibliotecas e abstrações sem necessidade.

As possibilidades fora do MVP estão em [expansões futuras](expansoes-futuras.md).

## O que acontece ao abrir a página?

Na primeira visita, de forma simplificada:

1. No servidor, os Server Components são executados. O Next.js também usa os Client Components para produzir o HTML inicial.
2. O navegador recebe esse HTML, informações sobre a árvore dos componentes e o JavaScript necessário para os Client Components.
3. O React executa os Client Components no navegador e tenta associar sua lógica à interface que já aparece na tela. Esse processo é a hidratação.
