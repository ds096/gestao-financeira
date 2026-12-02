# Expansões futuras

Estas ideias estão fora do MVP e dependem de autenticação, autorização e regras financeiras consistentes. Avalie cada uma antes de implementá-la.

## Receitas e despesas recorrentes

- **Objetivo e requisitos:** configurar frequência, início, término, pausa e geração de ocorrências.
- **Regras e modelagem:** estudar regra de recorrência vinculada a ocorrências, edições e correções retroativas.
- **Arquitetura e conhecimentos:** agendamento, processamento em segundo plano, filas e idempotência.
- **Desafios e decisões:** evitar lançamentos duplicados em reexecuções; definir fuso e geração antecipada ou sob demanda.
- **Cuidado no MVP:** manter precisão e datas coerentes sem criar tabelas antecipadas.

## Contas bancárias

- **Objetivo e requisitos:** cadastrar contas, saldo inicial, lançamentos associados e transferências.
- **Regras e modelagem:** avaliar entidade Conta e transferência com duas movimentações consistentes.
- **Arquitetura e conhecimentos:** transações atômicas, conciliação e cálculo de saldos.
- **Desafios e decisões:** evitar dupla contagem; definir arquivamento e saldos históricos.
- **Cuidado no MVP:** distinguir saldo por período de saldo bancário, sem obrigar uma conta fictícia.

## Cartões de crédito

- **Objetivo e requisitos:** cadastrar cartões, compras parceladas e faturas com fechamento e vencimento.
- **Regras e modelagem:** avaliar entidades de cartão, fatura e parcelas; definir cancelamento e pagamento.
- **Arquitetura e conhecimentos:** transações, cálculo de datas e conciliação com contas.
- **Desafios e decisões:** evitar contar compra e pagamento da fatura duas vezes; definir efeito das parcelas nos relatórios.
- **Cuidado no MVP:** manter tipo, valor e data claros sem modelar cartões antecipadamente.

## Exportação de relatórios

- **Objetivo e requisitos:** selecionar filtros e gerar CSV e PDF.
- **Regras e modelagem:** respeitar o acesso do usuário; avaliar se é necessário histórico de exportações.
- **Arquitetura e conhecimentos:** geração de arquivos e processamento em segundo plano quando o volume justificar.
- **Desafios e decisões:** proteger dados exportados, prevenir injeção em CSV e escolher processamento síncrono ou assíncrono.
- **Cuidado no MVP:** manter consultas e filtros compreensíveis.

## Importação de extratos

- **Objetivo e requisitos:** receber CSV e OFX, mapear campos, pré-visualizar e confirmar movimentações.
- **Regras e modelagem:** avaliar identificadores externos e histórico de importação; permitir revisão de duplicados.
- **Arquitetura e conhecimentos:** processamento de arquivos, validação, conciliação e idempotência.
- **Desafios e decisões:** detectar duplicatas sem descartar movimentações legítimas e proteger arquivos.
- **Cuidado no MVP:** preservar precisão e validar entradas sem criar serviços de importação antes da necessidade.

Em todas as expansões, avaliar auditoria financeira, permissões, impacto no dashboard e necessidade real de novas estruturas.
