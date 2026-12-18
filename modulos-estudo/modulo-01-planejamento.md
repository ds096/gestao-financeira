# Módulo 01 — Planejamento e visão do sistema

## 1. Objetivo

Transformar o escopo acordado em requisitos verificáveis, compreender as primeiras entidades e identificar decisões pendentes. Ao final, você terá histórias de usuário, regras e critérios de aceitação para orientar os módulos seguintes. Não há pré-requisito de implementação.

## 2. Conceitos fundamentais

Uma **história de usuário** descreve quem precisa de algo e para quê. Uma **regra de negócio** restringe o comportamento permitido. Um **critério de aceitação** descreve um resultado verificável, inclusive diante de entradas inválidas. Por exemplo: a história é registrar uma despesa; a regra proposta é exigir valor positivo; o critério verifica que o formulário recusa zero e informa o motivo.

Um **MVP** delimita o menor escopo escolhido para validar e aprender. Ele não elimina segurança: a proteção dos dados precisa existir antes de publicar uma versão que armazene informações reais.

## 3. Arquitetura e responsabilidades

A interface coleta informações e apresenta resultados. O servidor valida as entradas, identifica o usuário e aplica regras e autorização. O banco persiste informações e reforça restrições de integridade. Nesta etapa, descreva o fluxo sem implementar essas partes.

## 4. Decisões e trade-offs

Uma categoria vinculada a lançamentos não deve desaparecer sem uma regra clara. **Impedir a exclusão** preserva o histórico e é simples; **arquivar** permite ocultá-la em novos cadastros, mas exige tratar seu estado nas consultas. Avalie ambas e registre a decisão. Da mesma forma, progresso manual de meta é simples; aportes individuais oferecem histórico com mais regras e dados.

## 5. Atividades práticas

1. Leia [context.md](../context.md) e identifique decisões já tomadas e pendentes.
2. Descreva o fluxo de cadastrar receita e despesa, incluindo campos, validações e mensagens para falhas.
3. Descreva o fluxo de criar uma meta e atualizar seu progresso, propondo regras sem considerá-las definitivas.
4. Esboce as entidades Usuário, Categoria, Lançamento e Meta, seus atributos e relações. Marque dúvidas sobre categorias iniciais e metas.
5. Escreva critérios para impedir que um usuário veja ou altere dados de outro. Antes da autenticação estar pronta, use apenas dados fictícios em ambiente local.

Exemplo de história: **Como usuário, quero registrar uma despesa com categoria para acompanhar meus gastos.** Critérios propostos: data válida, descrição preenchida, valor maior que zero e categoria permitida ao usuário; ao salvar, a despesa aparece na listagem desse usuário.

## 6. Desafios

- Escreva três histórias adicionais, com pelo menos um critério de sucesso e um de falha para cada uma.
- Compare as alternativas para excluir categoria em uso e justifique sua escolha.
- Proponha como atualizar e corrigir o progresso de uma meta sem confundi-lo com um lançamento financeiro.
- Explique a diferença entre uma funcionalidade do MVP e uma expansão futura.

## 7. Critérios de conclusão

**Implementação e documentação**

- [ ] Registrei histórias e critérios para lançamentos, categorias e metas.
- [ ] Documentei cenários inválidos e isolamento entre usuários.
- [ ] Listei entidades, relações e decisões pendentes.

**Aprendizado**

- [ ] Sei explicar história de usuário, regra de negócio e critério de aceitação.
- [ ] Consigo justificar o tratamento escolhido para categoria vinculada.
- [ ] Consigo explicar por que os controles de acesso são responsabilidade do servidor.

Commit sugerido, caso o repositório já exista: `docs: definir planejamento inicial do sistema`.

## 8. Referências

- [User stories — Atlassian](https://www.atlassian.com/agile/project-management/user-stories)
- [Guia de autenticação do Next.js](https://nextjs.org/docs/app/guides/authentication)
- [Contexto do projeto](../context.md)

## 9. Planejamento definido

Este documento reúne os requisitos definidos no módulo 01. Detalhes indicados como pendentes devem ser resolvidos antes da implementação correspondente.

## Escopo do MVP

O sistema permite registrar receitas e despesas, organizar categorias, consultar lançamentos com pesquisa e filtros, visualizar um dashboard e acompanhar metas financeiras. Cada usuário acessa somente seus próprios dados. A aplicação começa como Next.js full stack; a separação posterior para NestJS é uma etapa de aprendizado.

## Histórias e critérios de aceitação

### 1. Registrar e consultar lançamentos

**História:** Como usuário, quero registrar receitas e despesas por categoria para acompanhar minha movimentação financeira.

- Ao informar descrição, valor positivo, tipo, data válida, inclusive futura, e categoria ativa compatível, o lançamento é salvo e aparece na listagem do usuário.
- Descrição, valor, tipo, data e categoria são obrigatórios; observação é opcional. Entradas inválidas impedem o salvamento e recebem mensagem explicativa.
- Receitas e despesas têm categorias distintas. A interface apresenta as categorias correspondentes ao tipo; ao trocar o tipo, limpa a seleção.
- O servidor rejeita categoria incompatível, arquivada ou que não pertença ao usuário, mesmo que enviada diretamente na requisição.
- Datas futuras são permitidas. A data civil é armazenada como `DATE` no PostgreSQL e exibida preservando ano, mês e dia.
- Valores são representados em centavos inteiros. Limites e normalização da entrada serão detalhados na implementação.

### 2. Editar e excluir lançamentos

**História:** Como usuário, quero corrigir ou apagar meus lançamentos para manter meus registros atualizados.

- A edição de lançamento próprio aceita dados válidos e aplica as mesmas validações do cadastro.
- Ao confirmar a exclusão, o lançamento próprio é apagado definitivamente e deixa de compor listagens e totais; ao cancelar, permanece inalterado.
- Tentativas de editar ou excluir dados de outro usuário são recusadas no servidor.
- **Pendente:** definir como editar um lançamento que já usa uma categoria arquivada.

### 3. Administrar categorias

**História:** Como usuário, quero organizar minhas categorias para classificar receitas e despesas de acordo com minhas necessidades.

- Cada usuário recebe uma cópia personalizável das categorias iniciais e pode criar categorias próprias de receita ou despesa.
- O status da categoria é um ENUM com os valores `Ativa` e `Arquivada`.
- O tipo da categoria é um ENUM com os valores `Receita` e `Despesa`. Uma categoria com lançamentos associados não pode ter seu tipo alterado.
- Uma categoria precisa ter nome e tipo. Nome duplicado para o mesmo usuário e tipo é recusado; a comparação de nomes será detalhada depois.
- Ao arquivar uma categoria, ela deixa de ser oferecida em novos lançamentos, mas continua visível no histórico dos lançamentos vinculados.
- Ao desarquivar, ela volta a estar disponível para lançamentos do tipo correspondente.
- Uma categoria sem lançamentos vinculados pode ser excluída definitivamente; uma categoria em uso não pode ser excluída e pode ser arquivada.
- Um usuário não pode alterar, arquivar, desarquivar ou excluir categorias pertencentes a outro usuário.

### 4. Criar metas e acompanhar aportes

**História:** Como usuário, quero criar metas e registrar aportes para acompanhar quanto já economizei para cada objetivo.

- Uma meta descreve um objetivo e seu valor alvo; seu prazo é opcional. A validação detalhada dos campos será definida antes da implementação.
- O usuário pode registrar aportes individuais; o sistema mantém seu histórico e calcula o progresso pela soma dos aportes.
- O usuário pode editar ou excluir seus próprios aportes e o progresso é recalculado.
- A soma pode ultrapassar o valor alvo: o sistema mostra o valor real e informa que a meta foi alcançada.
- Aportes não criam receitas ou despesas e não alteram o saldo.
- Tentativas de consultar ou alterar metas e aportes de outro usuário são recusadas.
- **Pendente:** definir detalhes do ciclo de vida de metas, condições de valores e datas dos aportes e comportamento após exclusão de uma meta.

### 5. Consultar a situação financeira

**História:** Como usuário, quero filtrar meus lançamentos e consultar um resumo para entender minha situação financeira.

- Pesquisa e filtros retornam apenas lançamentos do usuário autenticado.
- O saldo acumulado começa em zero e corresponde ao total das receitas menos o total das despesas registradas.
- O dashboard apresenta informações derivadas dos lançamentos do usuário. Dados excluídos deixam de integrar os cálculos.
- **Pendente:** definir filtros disponíveis e indicadores e períodos específicos do dashboard.

### 6. Acessar a própria conta

**História:** Como usuário, quero acessar minha conta para consultar meus dados financeiros com privacidade.

- O acesso será feito por e-mail e senha, com recuperação de senha por e-mail antes do uso com dados reais.
- Toda leitura ou alteração de dados individuais é autorizada no servidor a partir da sessão; o ID enviado pelo cliente não comprova propriedade.
- Sem autenticação válida, operações privadas são recusadas. Dados de outro usuário não são retornados nem alterados, mesmo que seu identificador seja informado.
- Até autenticação e autorização estarem prontas, utilizar apenas dados fictícios em ambiente local.

## Esboço das entidades

| Entidade | Atributos iniciais propostos | Relações |
|---|---|---|
| Usuário | identificador, e-mail e dados necessários à autenticação | Possui categorias, lançamentos e metas. |
| Categoria | identificador, nome, tipo (ENUM: `Receita` ou `Despesa`), status (ENUM: `Ativa` ou `Arquivada`), usuário | Pertence a um usuário; pode estar ligada a vários lançamentos. |
| Lançamento | identificador, descrição, valor em centavos, tipo, data, observação opcional, usuário, categoria | Pertence a um usuário e referencia uma categoria compatível desse usuário. |
| Meta | identificador, nome ou descrição do objetivo, valor alvo em centavos, prazo opcional, usuário | Pertence a um usuário e possui aportes. |
| Aporte | identificador, valor em centavos, meta | Pertence a uma meta; o acesso é condicionado à propriedade da meta. Outros atributos serão definidos na implementação. |

A lista descreve o domínio, não determina ainda a estrutura definitiva do banco. Restrições e índices serão detalhados na modelagem.

## Decisões a detalhar

- Comparação de nomes de categorias, limites monetários e validação de entrada.
- Edição de lançamento com categoria arquivada.
- Campos, validade de aportes, datas e ciclo de vida de metas.
- Filtros, indicadores do dashboard e regras de períodos.
- Implementação de autenticação, recuperação de senha e sessões.

## Exercício de aprendizado

1. Escolha uma história acima e identifique a necessidade do usuário.
2. Aponte uma regra de negócio e um critério de aceitação que a verifica.
3. Explique por que ocultar dados de outro usuário na interface, sozinho, não garante isolamento.
