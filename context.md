# Contexto — Gestão Financeira Pessoal

## Objetivo

Desenvolver conhecimentos de frontend, backend, banco de dados e engenharia de software, produzindo uma aplicação demonstrável em portfólio. A pessoa estudante implementa; o material orienta, explica e propõe desafios.

## Decisões estabelecidas

- MVP com receitas e despesas, categorias iniciais e personalizadas, dashboard, filtros e pesquisa, metas financeiras, autenticação e isolamento entre usuários.
- Lançamento: descrição, valor, tipo (receita ou despesa), data, categoria e observação opcional.
- Meta: acompanhamento de economia para um objetivo. Limite de gastos por categoria não está no MVP.
- Arquitetura inicial Next.js full stack; consolidação e posterior migração gradual para NestJS com finalidade pedagógica.
- Usar dados fictícios locais até que autenticação e autorização estejam prontas. Toda leitura e escrita de dados individuais deve ser autorizada no servidor.

## Decisões de planejamento — lançamentos

- Categorias são específicas para receitas ou despesas; o lançamento deve usar uma categoria compatível com seu tipo.
- O formulário apresenta apenas categorias compatíveis com o tipo de lançamento; ao trocar o tipo, limpa a categoria selecionada.
- Não são permitidos lançamentos com data futura.
- O usuário pode editar e excluir seus próprios lançamentos. A forma de exclusão permanece pendente.

## Decisões de planejamento — categorias

- O usuário pode arquivar e desarquivar categorias. Categorias arquivadas não ficam disponíveis para novos lançamentos, mas permanecem nos lançamentos existentes e no histórico. Ao desarquivar, voltam a ficar disponíveis para novos lançamentos compatíveis.

## Decisões de planejamento — metas

- O progresso da meta será calculado a partir de aportes individuais, mantendo seu histórico.

## Decisões adicionais do MVP

- Categorias iniciais são copiadas para cada usuário e podem ser personalizadas. Não permitir nomes duplicados para o mesmo usuário e tipo; critérios de comparação de nomes serão detalhados na implementação.
- Categorias sem lançamentos vinculados podem ser excluídas definitivamente; categorias em uso podem ser arquivadas.
- Lançamentos próprios podem ser excluídos definitivamente após confirmação.
- Saldo inicial é zero; saldo acumulado corresponde às receitas menos as despesas registradas.
- Aportes de metas podem ser editados e excluídos. O prazo da meta é opcional e os aportes podem ultrapassar o valor alvo; o valor real é exibido.
- Aportes não criam lançamentos financeiros e não alteram o saldo.
- Autenticação por e-mail e senha; implementar recuperação de senha por e-mail antes do uso com dados reais.
- Valores monetários usam centavos inteiros; limites serão definidos na implementação.
- Datas civis são armazenadas à meia-noite UTC (00:00:00.000Z), preservando ano, mês e dia. Para determinar o dia atual e validar datas futuras, usar o fuso America/Sao_Paulo. Exibição e conversão devem preservar a data civil, sem deslocá-la para o dia anterior. Timestamps técnicos representam instantes.

## Decisões a detalhar durante a implementação

- Comparação e normalização de nomes de categorias, limites de valores e critérios de arredondamento.
- Regras específicas de edição de lançamentos com categorias arquivadas e detalhes do ciclo de vida das metas.
- Implementação segura de senha, sessões e recuperação de conta.

## Entidades e responsabilidades propostas

Usuário possui lançamentos, metas e categorias personalizadas. Cada lançamento referencia uma categoria utilizável pelo mesmo usuário. O modelo das categorias iniciais depende de decisão. Interface e rotas Next.js chamam funções no servidor; estas validam e autorizam, aplicam regras de negócio e acessam PostgreSQL por Prisma. IDs fornecidos pelo cliente não comprovam propriedade.

## Convenções e restrições

Adotar nomes consistentes, commits claros, testes pertinentes, variáveis de ambiente e lockfile. Não versionar segredos. Conferir compatibilidade das versões ao instalar. Recorrência, contas, cartões, importação e exportação não integram o MVP; não criar tabelas ou abstrações antecipadas para elas.
