# Módulo 09 — Arquitetura inicial

## 1. Objetivo

Separar interface, regras e persistência sem antecipar complexidade. Use React, Next.js e Prisma dos módulos anteriores.

## 2. Conceitos fundamentais

Coesão significa manter responsabilidades relacionadas próximas. Acoplamento indica dependência entre partes. Uma camada de serviço pode concentrar um caso de uso; um repositório pode isolar acesso a dados. Ambos são ferramentas, não uma obrigação de criar muitas classes ou interfaces.

## 3. Arquitetura e responsabilidades

Página ou action recebe entrada; validação interpreta dados; função de aplicação aplica regras; persistência consulta o banco. Organize arquivos próximos por funcionalidade, por exemplo `features/categorias`, ajustando à estrutura real do projeto.

## 4. Decisões técnicas e trade-offs

Uma função direta é fácil de entender para o MVP. Um contrato de repositório e injeção ajudam quando troca de infraestrutura ou teste exige um limite claro, mas adicionam arquivos e manutenção. Crie a abstração quando houver problema concreto.

## 5. Implementação prática

Escolha um caso de uso fictício de criação de categoria e separe apresentação, validação e acesso a dados. Registre em uma decisão curta o problema, alternativas, escolha e consequências. Evite criar interface que apenas repete uma única função sem benefício. Verifique comportamento com entrada inválida e falha de banco.

## 6. Desafios

- Encontre uma regra de negócio que não deveria depender de JSX.
- Compare organização por camada e por funcionalidade.
- Explique como a separação ajuda na migração futura sem garantir que ela será trivial.

## 7. Critérios de conclusão

**Implementação:**

- [x] Responsabilidades do caso escolhido estão identificadas.
- [x] Erros esperados são tratados sem mostrar detalhes internos ao usuário.

**Aprendizado:**

- [x] Explico coesão, acoplamento e motivo das camadas escolhidas.
- [x] Justifico uma abstração que decidi não criar.

Commit sugerido: `refactor: separar responsabilidades iniciais`.

## 8. Referências

- [Camadas de apresentação, domínio e dados](https://martinfowler.com/bliki/PresentationDomainDataLayering.html)
- [Contexto e decisões](../context.md)

## 9. Decisão e resultado do módulo

- **Problema:** facilitar a manutenção e a organização, deixando claras as responsabilidades do caso de criação de categoria.
- **Alternativas:** organizar arquivos por camada ou agrupá-los por funcionalidade. Escolhemos agrupar por funcionalidade em `features/categorias`, mantendo a separação de responsabilidades dentro da pasta.
- **Divisão:** `validacao.ts` verifica nome e tipo; `criar-categoria.ts` coordena a validação, a normalização, a chamada de persistência e o tratamento de falhas; `categorias-repositorio.ts` salva pelo Prisma. A apresentação foi identificada como responsabilidade separada, mas o formulário ainda não foi implementado.
- **Consequências:** há mais arquivos para navegar, mas cada um possui uma responsabilidade mais clara. A separação pode facilitar uma futura migração do backend, sem torná-la automática.
- **Abstração adiada:** não criamos interface de repositório nem injeção de dependência, pois ainda não há necessidade concreta que justifique a complexidade adicional.
- **Verificações:** o TypeScript passou; o script rejeitou nome e tipo inválidos, criou uma categoria com nome normalizado e retornou mensagem genérica na tentativa duplicada. A indisponibilidade do banco não foi simulada.
- **Limitação:** o exercício usa usuário fictício; autenticação e autorização no servidor serão necessárias antes de trabalhar com dados reais.
