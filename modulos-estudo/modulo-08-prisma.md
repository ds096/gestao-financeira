# Módulo 08 — Prisma, migrations e persistência

## 1. Objetivo

Conectar a aplicação ao PostgreSQL, aproveitando a modelagem e o SQL do módulo 07.

## 2. Conceitos fundamentais

Um ORM permite descrever e consultar dados por meio de estruturas da linguagem. Migration registra uma mudança de esquema reproduzível; seed insere dados iniciais controlados. O ORM não elimina a necessidade de compreender consultas, constraints e transações.

## 3. Arquitetura e responsabilidades

O cliente Prisma roda no servidor e envia consultas ao PostgreSQL. O banco aplica integridade; a aplicação controla regras e identidade. A URL de conexão é configuração sensível e não deve chegar ao navegador nem ao repositório.

## 4. Decisões técnicas e trade-offs

Prisma favorece produtividade e tipagem; SQL direto oferece controle específico. Compare as consultas geradas e use SQL quando a necessidade o justificar. A configuração e os comandos de migration variam por versão: siga a documentação correspondente à versão instalada.

## 5. Implementação prática

Siga o guia oficial de PostgreSQL para aplicação existente. Registre as versões escolhidas, configure ambiente, cliente e conexão conforme a versão, crie modelo mínimo e migration em banco de desenvolvimento. Crie um seed reproduzível com dados fictícios; compare uma consulta ORM com o `SELECT` equivalente. Não rode comandos de reset em banco com dados importantes.

## 6. Desafios

- Explique diferença entre migration, seed e backup.
- Consulte lançamentos e suas categorias e compare a consulta com `JOIN`.
- Pesquise como uma transação reverte duas operações caso uma falhe.

## 7. Critérios de conclusão

**Implementação:**

- [ ] A aplicação consulta o banco local e a migration é reproduzível.
- [ ] Credenciais não foram versionadas e erro de conexão é identificado.

**Aprendizado:**

- [ ] Explico o que o ORM faz e o que continua sendo responsabilidade do banco.
- [ ] Consigo relacionar consulta Prisma ao SQL subjacente.

Commit sugerido: `feat: configurar persistencia inicial`.

## 8. Referências

- [Prisma e PostgreSQL em aplicação existente](https://www.prisma.io/docs/prisma-orm/quickstart/existing-app/postgresql)
- [Migrations](https://www.prisma.io/docs/orm/migrations)

## 9. Encerramento do módulo

**Status: concluído para aprendizado.** O projeto usa PostgreSQL no Neon e Prisma 7. A introspecção gerou o schema a partir das tabelas existentes; uma consulta de teste acessou lançamentos e categorias. A baseline `0_init` foi registrada no banco original e executada em um banco vazio; os seis CHECK foram verificados. A comparação completa das demais restrições permanece pendente.

Foi criada e aplicada a migration `adicionar_senha_hash`, com coluna opcional. O seed insere dados fictícios de usuário, categorias, lançamentos, meta e aporte; sua prevenção de duplicatas para entidades sem chave única depende de execução sequencial e da preservação dos valores de exemplo. O banco de desenvolvimento foi atualizado com as migrations. A página temporária de teste foi removida; a tela principal ainda usa dados fictícios. Lint e build passaram conforme verificação realizada durante o módulo.

**Pendências para publicação:** revisar os alertas de segurança das dependências e confirmar a equivalência completa da baseline. As regras CHECK exigem SQL explícito nas migrations. A coluna de hash não implementa autenticação; até haver autenticação e autorização, usar dados fictícios. Uma falha real de conexão e a reprodução integral da estrutura não foram verificadas neste encerramento.

Em produção, aplicar migrations pendentes com `prisma migrate deploy` em processo controlado, usando credenciais de produção no ambiente de implantação; testar compatibilidade entre aplicação e banco antes da publicação. Não executar seed de desenvolvimento em produção.
