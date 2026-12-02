# Módulo 24 — Docker e ambientes

## 1. Objetivo

Reproduzir o ambiente local e preparar serviços para execução, sem confundir desenvolvimento com produção. Este módulo pode ser antecipado para executar o banco do módulo 07.

## 2. Conceitos fundamentais

Imagem é um modelo de execução; container é uma instância. Volume persiste dados além da vida do container; rede conecta serviços. Dockerfile descreve a construção de imagem; Compose descreve serviços, volumes e configuração conjunta.

## 3. Arquitetura e responsabilidades

Compose pode executar PostgreSQL e aplicação em serviços separados. Variáveis configuram conexões; volume preserva dados locais. Desenvolvimento, teste e produção usam credenciais e bancos distintos.

## 4. Decisões técnicas e trade-offs

Banco em container facilita ambiente reproduzível; um banco gerenciado pode reduzir trabalho operacional, mas envolve custo e dependência de provedor. Volume não substitui backup testado.

## 5. Implementação prática

Crie Compose para PostgreSQL de desenvolvimento com volume e verificação de saúde. Conecte a aplicação usando variáveis de ambiente e confira logs. Pare e inicie o serviço para verificar persistência sem excluir volumes. Quando necessário, prepare Dockerfile multi-stage e confira que segredos não estão na imagem. Documente como iniciar e parar serviços.

## 6. Desafios

- Diferencie imagem, container e volume.
- Explique como o nome do serviço é resolvido dentro da rede Compose.
- Compare ambiente local e produção sem reutilizar credenciais.

## 7. Critérios de conclusão

**Implementação:**

- [ ] Banco local inicia e mantém dados fictícios após reinício.
- [ ] Configurações sensíveis não estão versionadas nem embutidas na imagem.

**Aprendizado:**

- [ ] Explico Dockerfile, rede e volume e seus limites.
- [ ] Consigo identificar os ambientes antes de qualquer limpeza.

Commit sugerido: `chore: configurar ambiente docker`.

## 8. Referências

- [Docker Compose](https://docs.docker.com/compose/)
- [Dockerfile](https://docs.docker.com/reference/dockerfile/)
