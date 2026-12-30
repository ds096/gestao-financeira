# Contexto — Gestão Financeira Pessoal

## Objetivo

Desenvolver conhecimentos de frontend, backend, banco de dados e engenharia de software, produzindo uma aplicação demonstrável em portfólio. A pessoa estudante implementa; o material orienta, explica e propõe desafios.

## Decisões estabelecidas

- MVP com receitas e despesas, categorias iniciais e personalizadas, dashboard, filtros e pesquisa, metas financeiras, autenticação e isolamento entre usuários.
- Lançamento: descrição, valor, data, categoria e observação opcional. Seu tipo (receita ou despesa) é obtido da categoria, sem atributo de tipo próprio no lançamento.
- Meta: acompanhamento de economia para um objetivo. Limite de gastos por categoria não está no MVP.
- Banco de dados PostgreSQL hospedado no Neon; o SQL Editor do Neon será usado na prática de SQL.
- Arquitetura inicial Next.js full stack; consolidação e posterior migração gradual para NestJS com finalidade pedagógica.
- Organizar o código por funcionalidade, mantendo próximas as responsabilidades relacionadas a cada área, como categorias e lançamentos. Separar apresentação, validação, regras e persistência conforme a necessidade, sem criar abstrações ou arquivos antecipadamente.
- Usar dados fictícios locais até que autenticação e autorização estejam prontas. Toda leitura e escrita de dados individuais deve ser autorizada no servidor.

## Decisões de planejamento — lançamentos

- Categorias são específicas para receitas ou despesas; o lançamento deve usar uma categoria compatível com seu tipo.
- O formulário apresenta apenas categorias compatíveis com o tipo de lançamento; ao trocar o tipo, limpa a categoria selecionada.
- São permitidos lançamentos com data futura.
- Ao editar um lançamento e escolher uma categoria de outro tipo, a interface solicita confirmação; ao cancelar, mantém a categoria anterior. A alteração confirmada modifica o tipo derivado e os totais correspondentes.
- As tabelas `categorias` e `lancamentos` possuem `usuario_id`. Uma chave estrangeira composta em `lancamentos` (`categoria_id`, `usuario_id`) referencia o par único (`id`, `usuario_id`) de `categorias`, garantindo que ambos pertençam ao mesmo usuário. O servidor obtém a identidade da sessão e autoriza a operação.
- O usuário pode editar e excluir definitivamente seus próprios lançamentos após confirmação.

## Decisões de planejamento — categorias

- O status da categoria é um ENUM com os valores `Ativa` e `Arquivada`; o arquivamento preserva os lançamentos associados.
- O tipo da categoria é um ENUM com os valores `Receita` e `Despesa`. Não é permitido alterar o tipo de uma categoria que já possua lançamentos associados.

- O usuário pode arquivar e desarquivar categorias. Categorias arquivadas não ficam disponíveis para novos lançamentos, mas permanecem nos lançamentos existentes e no histórico. Ao desarquivar, voltam a ficar disponíveis para novos lançamentos compatíveis.

## Decisões de planejamento — metas

- A meta de economia contém `id`, `nome`, `valor_alvo_em_centavos`, `prazo` opcional e `usuario_id`. Nome, valor-alvo e usuário são obrigatórios; o valor-alvo deve ser positivo.
- Cada aporte contém `id`, `valor_em_centavos`, `data` e `meta_id`; todos são obrigatórios. Uma meta pode ter vários aportes e cada aporte pertence a uma meta.
- O progresso é calculado pela soma dos aportes individuais. Um aporte pode ser positivo ou negativo, mas não pode ser zero nem ter data futura, considerando o dia atual em `America/Sao_Paulo`.
- A soma dos aportes de uma meta não pode ficar negativa, inclusive após inclusão, edição ou exclusão. A implementação deve tratar operações concorrentes para preservar essa regra.
- Ao excluir uma meta, solicitar confirmação; após confirmar, excluir a meta e todos os seus aportes. A chave estrangeira de aporte para meta pode usar `ON DELETE CASCADE`.

## Decisões adicionais do MVP

- Categorias iniciais são copiadas para cada usuário e podem ser personalizadas. Não permitir nomes duplicados para o mesmo usuário e tipo; critérios de comparação de nomes serão detalhados na implementação.
- Categorias sem lançamentos vinculados podem ser excluídas definitivamente; categorias em uso podem ser arquivadas.
- Lançamentos próprios podem ser excluídos definitivamente após confirmação.
- O saldo inicial é zero. O saldo atual corresponde às receitas menos as despesas com data até hoje, inclusive.
- Exibir separadamente receitas futuras e despesas futuras, considerando datas posteriores a hoje. O saldo projetado é o saldo atual mais todas as receitas futuras menos todas as despesas futuras cadastradas; filtros por período ficam para definição posterior.
- Aportes de metas podem ser editados e excluídos. O prazo da meta é opcional e os aportes podem ultrapassar o valor alvo; o valor real é exibido.
- Aportes não criam lançamentos financeiros e não alteram o saldo.
- Autenticação por e-mail e senha; implementar recuperação de senha por e-mail antes do uso com dados reais.
- Valores monetários usam centavos inteiros; limites serão definidos na implementação.
- Datas civis são armazenadas no PostgreSQL como `DATE`, preservando ano, mês e dia sem horário ou fuso. Quando for necessário determinar o dia atual, usar o fuso America/Sao_Paulo. Exibição e conversão devem preservar a data civil, sem deslocá-la para o dia anterior. Timestamps técnicos representam instantes.

## Decisões a detalhar durante a implementação

- Comparação e normalização de nomes de categorias, limites de valores e critérios de arredondamento.
- Regras específicas de edição de lançamentos com categorias arquivadas e demais detalhes do ciclo de vida das metas.
- Implementação segura de senha, sessões e recuperação de conta.

## Entidades e responsabilidades propostas

Usuário possui lançamentos, metas e categorias personalizadas. Cada lançamento referencia uma categoria utilizável pelo mesmo usuário. As categorias iniciais são copiadas para cada usuário. Interface e rotas Next.js chamam funções no servidor; estas validam e autorizam, aplicam regras de negócio e acessam PostgreSQL por Prisma. IDs fornecidos pelo cliente não comprovam propriedade.

## Estrutura atual do banco de dados

Referência para consultas futuras: PostgreSQL no Neon. O esquema abaixo reúne o SQL criado no módulo 07 e o `prisma/schema.prisma` gerado por introspecção. Não houve nova consulta ao banco para verificar alterações posteriores. Os nomes listados são nomes do PostgreSQL; os campos de relação do Prisma não são colunas adicionais. As restrições `CHECK` estão descritas a partir do SQL executado, pois não são representadas integralmente no schema do Prisma.

Todos os IDs usam `BIGINT GENERATED ALWAYS AS IDENTITY` e são chaves primárias. Todos os campos são `NOT NULL`, exceto os indicados como opcionais. Valores monetários são inteiros em centavos.

### Tipos ENUM

| Tipo | Valores |
| --- | --- |
| `tipo_categoria` | `Receita`, `Despesa` |
| `status_categoria` | `Ativa`, `Arquivada` |

### `usuarios`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| `id` | `BIGINT` | Chave primária; identidade gerada pelo banco. |
| `email` | `TEXT` | Obrigatório e único. |

Esta estrutura é inicial; os campos e mecanismos de autenticação ainda serão definidos.

### `categorias`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| `id` | `BIGINT` | Chave primária; identidade gerada pelo banco. |
| `nome` | `TEXT` | Obrigatório; `CHECK (length(trim(nome)) > 0)`, chamado `categorias_nome_nao_vazio`. |
| `tipo` | `tipo_categoria` | Obrigatório. |
| `status` | `status_categoria` | Obrigatório; padrão `Ativa`. |
| `usuario_id` | `BIGINT` | FK `categorias_usuario_fk` para `usuarios(id)`, com `ON DELETE RESTRICT`. |

- `categorias_id_usuario_unico`: `UNIQUE (id, usuario_id)`, referência para a FK composta de lançamentos.
- `categorias_nome_tipo_usuario_unico`: `UNIQUE (usuario_id, tipo, nome)`. A comparação e normalização de nomes ainda precisam ser detalhadas; a restrição atual usa o valor armazenado.

### `lancamentos`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| `id` | `BIGINT` | Chave primária; identidade gerada pelo banco. |
| `descricao` | `TEXT` | Obrigatória; `CHECK (length(trim(descricao)) > 0)`, chamado `lancamentos_descricao_nao_vazia`. |
| `valor_em_centavos` | `BIGINT` | Obrigatório; `CHECK (valor_em_centavos > 0)`, chamado `lancamentos_valor_positivo`. |
| `data` | `DATE` | Obrigatória; aceita data futura. |
| `observacao` | `TEXT` | Opcional (`NULL`). |
| `usuario_id` | `BIGINT` | FK `lancamentos_usuario_fk` para `usuarios(id)`, com `ON DELETE RESTRICT`. |
| `categoria_id` | `BIGINT` | Obrigatório; integra a FK composta com `usuario_id`. |

- `lancamentos_categoria_usuario_fk`: `FOREIGN KEY (categoria_id, usuario_id) REFERENCES categorias(id, usuario_id) ON DELETE RESTRICT`. Garante que categoria e lançamento tenham o mesmo dono e impede excluir uma categoria referenciada.
- Não há coluna de tipo: receita ou despesa é obtida da categoria.

### `metas`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| `id` | `BIGINT` | Chave primária; identidade gerada pelo banco. |
| `nome` | `TEXT` | Obrigatório; `CHECK (length(trim(nome)) > 0)`, chamado `metas_nome_nao_vazio`. |
| `valor_alvo_em_centavos` | `BIGINT` | Obrigatório; `CHECK (valor_alvo_em_centavos > 0)`, chamado `metas_valor_alvo_positivo`. |
| `prazo` | `DATE` | Opcional (`NULL`). |
| `usuario_id` | `BIGINT` | FK `metas_usuario_fk` para `usuarios(id)`, com `ON DELETE RESTRICT`. |

### `aportes`

| Coluna | Tipo | Restrições |
| --- | --- | --- |
| `id` | `BIGINT` | Chave primária; identidade gerada pelo banco. |
| `valor_em_centavos` | `BIGINT` | Obrigatório; `CHECK (valor_em_centavos <> 0)`, chamado `aportes_valor_nao_zero`; aceita valores positivos e negativos. |
| `data` | `DATE` | Obrigatória. |
| `meta_id` | `BIGINT` | FK `aportes_meta_fk` para `metas(id)`, com `ON DELETE CASCADE`. |

### Regras ainda não garantidas pelo esquema inicial

- Impedir aporte futuro e saldo de aportes negativo, inclusive em alterações concorrentes.
- Impedir alteração do tipo de uma categoria com lançamentos e novos lançamentos em categoria arquivada.
- Autenticar e autorizar cada operação para o usuário da sessão; a FK composta não substitui autorização.
- Garantir confirmação pela interface ao excluir metas ou ao mudar o tipo de um lançamento por troca de categoria.

A data civil é `DATE` no PostgreSQL, embora o Prisma a apresente como `DateTime @db.Date`; conversões devem preservar o dia civil. As regras `CHECK` permanecem no PostgreSQL, mas exigem atenção nas migrations do Prisma, pois não são integralmente expressas no schema Prisma.

## Convenções e restrições

Adotar nomes consistentes, commits claros, testes pertinentes, variáveis de ambiente e lockfile. Não versionar segredos. Conferir compatibilidade das versões ao instalar. Recorrência, contas, cartões, importação e exportação não integram o MVP; não criar tabelas ou abstrações antecipadas para elas.
