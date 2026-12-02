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
