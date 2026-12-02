# Módulo 02 — Ambiente, Next.js, TypeScript e Git

## 1. Objetivo

Preparar o ambiente e iniciar a aplicação. Retome os requisitos do [módulo 01](modulo-01-planejamento.md). Ao final, você terá um projeto Next.js local, executável e versionado.

## 2. Conceitos fundamentais

Node.js executa ferramentas JavaScript fora do navegador. O npm instala pacotes e executa scripts; o lockfile registra a resolução de dependências. TypeScript verifica tipos antes da execução, mas não valida dados recebidos em tempo de execução. Git registra alterações em commits; GitHub hospeda repositórios e facilita colaboração.

## 3. Arquitetura e responsabilidades

O navegador apresenta a interface; o processo Next.js serve a aplicação e futuramente executará código no servidor. O repositório registra código e configuração, enquanto variáveis de ambiente guardam configurações que diferem entre ambientes.

## 4. Decisões técnicas e trade-offs

npm, pnpm e yarn gerenciam dependências; use um deles de forma consistente. O npm é suficiente para iniciar. Arquivos `.env` com credenciais não devem entrar no Git; um `.env.example` sem segredos documenta nomes necessários.

## 5. Implementação prática

1. Instale Git e uma versão Node LTS compatível com o Next.js escolhido. No terminal, verifique `node --version`, `npm --version` e `git --version`.
2. Em uma pasta destinada ao código, execute `npx create-next-app@latest` e escolha TypeScript, ESLint, Tailwind e App Router. Leia as opções antes de responder.
3. Entre na pasta gerada e execute `npm run dev`; abra o endereço informado. Execute `npm run build` para verificar o build e `git status` para inspecionar mudanças.
4. Verifique `.gitignore`, não inclua credenciais, faça um commit inicial e crie uma branch de estudo.

## 6. Desafios

- Explique o papel de `package.json` e do lockfile.
- Faça uma alteração pequena em uma branch e integre-a; explique merge e rebase.
- Em arquivos de teste descartáveis, produza e resolva um conflito sem sobrescrever trabalho de terceiros.

## 7. Critérios de conclusão

**Implementação:**

- [ ] O servidor de desenvolvimento inicia e a página abre.
- [ ] O build termina com sucesso e o repositório não contém credenciais.

**Aprendizado:**

- [ ] Explico o papel de Node, npm, Next.js, Git e TypeScript.
- [ ] Consigo criar branch, commit e resolver conflito simples.

Commit sugerido: `chore: iniciar aplicacao Next.js`.

## 8. Referências

- [Instalação do Next.js](https://nextjs.org/docs/app/getting-started/installation)
- [Documentação do Git](https://git-scm.com/doc)
